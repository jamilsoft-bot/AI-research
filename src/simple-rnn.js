'use strict';

const { tf } = require('./tf-runtime');

let modelCounter = 0;

function seededRandom(seed) {
  let state = seed >>> 0;
  return function random() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

function initializedValues(length, limit, random) {
  const values = new Float32Array(length);
  for (let i = 0; i < length; i++) values[i] = (random() * 2 - 1) * limit;
  return values;
}

function makeVariable(values, shape, name) {
  const initial = tf.tensor(values, shape, 'float32');
  const variable = tf.variable(initial, true, name);
  initial.dispose();
  return variable;
}

function createSimpleRnnModel(vocabularySize, dimensions = {}, seed = 42) {
  if (!Number.isInteger(vocabularySize) || vocabularySize < 4) {
    throw new Error('Invalid vocabulary size.');
  }

  const embeddingDim = dimensions.embeddingDim || 32;
  const hiddenDim = dimensions.hiddenDim || 128;
  if (!Number.isInteger(embeddingDim) || embeddingDim < 1 ||
      !Number.isInteger(hiddenDim) || hiddenDim < 1) {
    throw new Error('Model dimensions must be positive integers.');
  }

  const random = seededRandom(seed);
  const prefix = 'amelio_simple_rnn_' + (++modelCounter);

  // Glorot-uniform limits for the dense matrices; embeddings use a small uniform range.
  const embedding = makeVariable(
    initializedValues(vocabularySize * embeddingDim, 0.05, random),
    [vocabularySize, embeddingDim],
    prefix + '_embedding'
  );
  const inputLimit = Math.sqrt(6 / (embeddingDim + hiddenDim));
  const recurrentLimit = Math.sqrt(6 / (hiddenDim + hiddenDim));
  const outputLimit = Math.sqrt(6 / (hiddenDim + vocabularySize));

  const inputKernel = makeVariable(
    initializedValues(embeddingDim * hiddenDim, inputLimit, random),
    [embeddingDim, hiddenDim],
    prefix + '_input_kernel'
  );
  const recurrentKernel = makeVariable(
    initializedValues(hiddenDim * hiddenDim, recurrentLimit, random),
    [hiddenDim, hiddenDim],
    prefix + '_recurrent_kernel'
  );
  const hiddenBias = makeVariable(
    new Float32Array(hiddenDim),
    [hiddenDim],
    prefix + '_hidden_bias'
  );
  const outputKernel = makeVariable(
    initializedValues(hiddenDim * vocabularySize, outputLimit, random),
    [hiddenDim, vocabularySize],
    prefix + '_output_kernel'
  );
  const outputBias = makeVariable(
    new Float32Array(vocabularySize),
    [vocabularySize],
    prefix + '_output_bias'
  );

  const trainableVariables = [
    embedding, inputKernel, recurrentKernel, hiddenBias, outputKernel, outputBias
  ];

  return {
    vocabularySize,
    embeddingDim,
    hiddenDim,
    embedding,
    inputKernel,
    recurrentKernel,
    hiddenBias,
    outputKernel,
    outputBias,
    trainableVariables
  };
}

function batchLoss(model, inputIds, targetIds, padId = model.vocabularySize) {
  if (inputIds.rank !== 2 || targetIds.rank !== 2 ||
      inputIds.shape[0] !== targetIds.shape[0] ||
      inputIds.shape[1] !== targetIds.shape[1]) {
    throw new Error('Inputs and targets must have matching [batch, sequence] shapes.');
  }

  const batchSize = inputIds.shape[0];
  const sequenceLength = inputIds.shape[1];

  return tf.tidy(() => {
    // PAD uses a zero vector and has no trainable embedding row.
    const inputMask = tf.cast(tf.notEqual(inputIds, padId), 'float32').expandDims(2);
    const safeInputs = tf.where(
      tf.notEqual(inputIds, padId),
      inputIds,
      tf.zerosLike(inputIds)
    );
    const embedded = tf.gather(model.embedding, safeInputs).mul(inputMask);

    let hidden = tf.zeros([batchSize, model.hiddenDim]);
    let summedLoss = tf.scalar(0);
    let validCount = tf.scalar(0);

    for (let step = 0; step < sequenceLength; step++) {
      const currentEmbedding = tf.slice(
        embedded,
        [0, step, 0],
        [batchSize, 1, model.embeddingDim]
      ).squeeze([1]);

      hidden = tf.tanh(
        tf.matMul(currentEmbedding, model.inputKernel)
          .add(tf.matMul(hidden, model.recurrentKernel))
          .add(model.hiddenBias)
      );

      const logits = tf.matMul(hidden, model.outputKernel).add(model.outputBias);
      const currentTargets = tf.slice(targetIds, [0, step], [batchSize, 1]).reshape([batchSize]);
      const validMask = tf.cast(tf.notEqual(currentTargets, padId), 'float32');
      const safeTargets = tf.where(
        tf.notEqual(currentTargets, padId),
        currentTargets,
        tf.zerosLike(currentTargets)
      );

      const logProbabilities = tf.logSoftmax(logits, 1);
      const selectedLogProbabilities = tf.sum(
        logProbabilities.mul(tf.oneHot(safeTargets, model.vocabularySize)),
        1
      );

      summedLoss = summedLoss.add(
        tf.sum(selectedLogProbabilities.neg().mul(validMask))
      );
      validCount = validCount.add(tf.sum(validMask));
    }

    return summedLoss.div(tf.maximum(validCount, tf.scalar(1)));
  });
}

function trainBatch(model, inputs, targets, optimizer, clipNorm = 1.0, padId = model.vocabularySize) {
  if (!(clipNorm > 0)) throw new Error('clipNorm must be positive.');

  const result = tf.variableGrads(
    () => batchLoss(model, inputs, targets, padId),
    model.trainableVariables
  );

  try {
    return tf.tidy(() => {
      const gradientValues = Object.values(result.grads);
      const squaredNorms = gradientValues.map(gradient => tf.sum(tf.square(gradient)));
      const globalNorm = tf.sqrt(tf.addN(squaredNorms));
      const scale = tf.minimum(
        tf.scalar(1),
        tf.scalar(clipNorm).div(globalNorm.add(tf.scalar(1e-12)))
      );

      const clippedGradients = {};
      for (const variable of model.trainableVariables) {
        clippedGradients[variable.name] = result.grads[variable.name].mul(scale);
      }
      optimizer.applyGradients(clippedGradients);

      const loss = result.value.dataSync()[0];
      const gradientNorm = globalNorm.dataSync()[0];
      if (!Number.isFinite(loss) || !Number.isFinite(gradientNorm)) {
        throw new Error('Non-finite loss or gradient norm.');
      }
      return { loss, gradient_norm: gradientNorm };
    });
  } finally {
    result.value.dispose();
    for (const gradient of Object.values(result.grads)) gradient.dispose();
  }
}

function exportWeights(model) {
  const entries = [
    ['embedding', model.embedding],
    ['input_kernel', model.inputKernel],
    ['recurrent_kernel', model.recurrentKernel],
    ['hidden_bias', model.hiddenBias],
    ['output_kernel', model.outputKernel],
    ['output_bias', model.outputBias]
  ];
  const weights = {};
  for (const [name, variable] of entries) {
    weights[name] = {
      shape: variable.shape.slice(),
      values: Array.from(variable.dataSync())
    };
  }
  return weights;
}

function assignWeights(model, weights) {
  const mapping = [
    ['embedding', model.embedding],
    ['input_kernel', model.inputKernel],
    ['recurrent_kernel', model.recurrentKernel],
    ['hidden_bias', model.hiddenBias],
    ['output_kernel', model.outputKernel],
    ['output_bias', model.outputBias]
  ];

  for (const [name, variable] of mapping) {
    const saved = weights[name];
    if (!saved || JSON.stringify(saved.shape) !== JSON.stringify(variable.shape) ||
        !Array.isArray(saved.values) || saved.values.length !== variable.size) {
      throw new Error('Invalid or incompatible model weight: ' + name);
    }
    if (!saved.values.every(Number.isFinite)) {
      throw new Error('Non-finite model weight: ' + name);
    }
    const tensor = tf.tensor(saved.values, saved.shape, 'float32');
    variable.assign(tensor);
    tensor.dispose();
  }
}

function disposeModel(model) {
  for (const variable of model.trainableVariables) variable.dispose();
}

module.exports = {
  tf,
  seededRandom,
  createSimpleRnnModel,
  batchLoss,
  trainBatch,
  exportWeights,
  assignWeights,
  disposeModel
};
