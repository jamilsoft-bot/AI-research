#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { performance } = require('node:perf_hooks');
const { tf, initializeBackend } = require('../src/tf-runtime');
const {
  createSimpleRnnModel,
  trainBatch,
  exportWeights,
  assignWeights,
  disposeModel,
  seededRandom
} = require('../src/simple-rnn');
const { ROOT, loadVocabulary, loadSplit } = require('../src/corpus');
const { buildSequences, countValidTokens } = require('../src/rnn-corpus');

const CONFIG = {
  seed: 42,
  embedding_dim: 32,
  hidden_dim: 128,
  sequence_length: 64,
  batch_size: 64,
  learning_rate: 0.001,
  max_epochs: 30,
  patience: 5,
  gradient_clip_global_norm: 1.0,
  max_generation_length: 512
};
const MODEL_ID = 'amelio-v0.2-simple-rnn';
const ARCHITECTURE_ID = 'character_embedding_simple_rnn';
const ARTIFACT_DIR = path.join(ROOT, 'artifacts', MODEL_ID);
const V0_1_TEST_CROSS_ENTROPY = 2.45821773181581;
const UNIGRAM_TEST_CROSS_ENTROPY = 3.1206579935307195;

function shuffledIndices(length, random) {
  const indices = Array.from({ length }, (_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function makeBatch(sequences, order, offset, batchSize, sequenceLength, padId) {
  const count = Math.min(batchSize, order.length - offset);
  const inputValues = new Int32Array(count * sequenceLength);
  const targetValues = new Int32Array(count * sequenceLength);
  inputValues.fill(padId);
  targetValues.fill(padId);

  let validTokens = 0;
  for (let row = 0; row < count; row++) {
    const sequence = sequences[order[offset + row]];
    inputValues.set(sequence.inputs, row * sequenceLength);
    targetValues.set(sequence.targets, row * sequenceLength);
    validTokens += sequence.validLength;
  }

  return {
    inputs: tf.tensor2d(inputValues, [count, sequenceLength], 'int32'),
    targets: tf.tensor2d(targetValues, [count, sequenceLength], 'int32'),
    validTokens
  };
}

function evaluateSequences(model, sequences, padId) {
  let weightedLoss = 0;
  let tokenCount = 0;

  for (let offset = 0; offset < sequences.length; offset += CONFIG.batch_size) {
    const order = Array.from(
      { length: Math.min(CONFIG.batch_size, sequences.length - offset) },
      (_, index) => offset + index
    );
    const batch = makeBatch(
      sequences, order, 0, CONFIG.batch_size, CONFIG.sequence_length, padId
    );
    try {
      const loss = batchLossForEvaluation(model, batch.inputs, batch.targets, padId);
      weightedLoss += loss * batch.validTokens;
      tokenCount += batch.validTokens;
    } finally {
      batch.inputs.dispose();
      batch.targets.dispose();
    }
  }

  const crossEntropy = weightedLoss / tokenCount;
  return {
    cross_entropy: crossEntropy,
    perplexity: Math.exp(crossEntropy),
    tokens: tokenCount
  };
}

function batchLossForEvaluation(model, inputs, targets, padId) {
  const { batchLoss } = require('../src/simple-rnn');
  const tensor = batchLoss(model, inputs, targets, padId);
  try {
    return tensor.dataSync()[0];
  } finally {
    tensor.dispose();
  }
}

function snapshotWeights(model) {
  return exportWeights(model);
}

function countParameters(weights) {
  return Object.values(weights).reduce((sum, weight) => sum + weight.values.length, 0);
}

function writeJsonAtomically(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const temporaryPath = filePath + '.tmp';
  fs.writeFileSync(temporaryPath, JSON.stringify(value, null, 2) + '\n', 'utf8');
  fs.renameSync(temporaryPath, filePath);
}

async function main() {
  const startedAt = performance.now();
  const backend = await initializeBackend();
  console.log('[Amelio] TensorFlow runtime: ' + backend.runtime_package +
    '; backend: ' + backend.backend + '; accelerator: ' + backend.accelerator + '.');
  if (backend.fallback_reason) {
    console.warn('[Amelio] GPU unavailable; using CPU: ' + backend.fallback_reason);
  }

  const vocabulary = loadVocabulary();
  const trainSequences = buildSequences(
    loadSplit('train', vocabulary), vocabulary.vocabulary_size, CONFIG.sequence_length
  );
  const validationSequences = buildSequences(
    loadSplit('validation', vocabulary), vocabulary.vocabulary_size, CONFIG.sequence_length
  );
  const testSequences = buildSequences(
    loadSplit('test', vocabulary), vocabulary.vocabulary_size, CONFIG.sequence_length
  );
  if (!trainSequences.length || !validationSequences.length || !testSequences.length) {
    throw new Error('Training, validation, and test splits must all contain sequences.');
  }

  const padId = vocabulary.vocabulary_size;
  const model = createSimpleRnnModel(
    vocabulary.vocabulary_size,
    { embeddingDim: CONFIG.embedding_dim, hiddenDim: CONFIG.hidden_dim },
    CONFIG.seed
  );
  const optimizer = tf.train.adam(CONFIG.learning_rate);
  const random = seededRandom(CONFIG.seed + 1);

  let bestValidation = Infinity;
  let bestEpoch = 0;
  let epochsWithoutImprovement = 0;
  let bestWeights = null;
  let bestValidationMetrics = null;
  const history = [];
  const trainingTokenCount = countValidTokens(trainSequences);
  const validationTokenCount = countValidTokens(validationSequences);
  const testTokenCount = countValidTokens(testSequences);

  console.log('[Amelio] Sequences: train=' + trainSequences.length +
    ', validation=' + validationSequences.length + ', test=' + testSequences.length + '.');
  console.log('[Amelio] Valid next-character targets: train=' + trainingTokenCount.toLocaleString() +
    ', validation=' + validationTokenCount.toLocaleString() +
    ', test=' + testTokenCount.toLocaleString() + '.');

  try {
    for (let epoch = 1; epoch <= CONFIG.max_epochs; epoch++) {
      const epochStarted = performance.now();
      const order = shuffledIndices(trainSequences.length, random);
      let weightedTrainLoss = 0;
      let seenTokens = 0;
      let weightedGradientNorm = 0;
      let gradientBatches = 0;

      for (let offset = 0; offset < order.length; offset += CONFIG.batch_size) {
        const batch = makeBatch(
          trainSequences, order, offset, CONFIG.batch_size, CONFIG.sequence_length, padId
        );
        try {
          const result = trainBatch(
            model,
            batch.inputs,
            batch.targets,
            optimizer,
            CONFIG.gradient_clip_global_norm,
            padId
          );
          weightedTrainLoss += result.loss * batch.validTokens;
          seenTokens += batch.validTokens;
          weightedGradientNorm += result.gradient_norm;
          gradientBatches++;
        } finally {
          batch.inputs.dispose();
          batch.targets.dispose();
        }
      }

      const trainCrossEntropy = weightedTrainLoss / seenTokens;
      const validationMetrics = evaluateSequences(model, validationSequences, padId);
      if (!Number.isFinite(trainCrossEntropy) ||
          !Number.isFinite(validationMetrics.cross_entropy)) {
        throw new Error('Non-finite loss encountered at epoch ' + epoch + '.');
      }

      const record = {
        epoch,
        train_cross_entropy: trainCrossEntropy,
        train_perplexity: Math.exp(trainCrossEntropy),
        validation: validationMetrics,
        mean_preclip_gradient_norm: weightedGradientNorm / gradientBatches,
        duration_seconds: (performance.now() - epochStarted) / 1000
      };
      history.push(record);
      console.log(JSON.stringify(record));

      if (validationMetrics.cross_entropy < bestValidation) {
        bestValidation = validationMetrics.cross_entropy;
        bestEpoch = epoch;
        epochsWithoutImprovement = 0;
        bestWeights = snapshotWeights(model);
        bestValidationMetrics = validationMetrics;
      } else {
        epochsWithoutImprovement++;
      }

      if (epochsWithoutImprovement >= CONFIG.patience) {
        console.log('[Amelio] Early stopping after ' + epoch + ' epochs.');
        break;
      }
    }

    if (!bestWeights) throw new Error('Training did not produce a valid checkpoint.');
    assignWeights(model, bestWeights);

    const testMetrics = evaluateSequences(model, testSequences, padId);
    const elapsedSeconds = (performance.now() - startedAt) / 1000;
    const parameterCount = countParameters(bestWeights);
    const memory = tf.memory();

    const artifact = {
      schema_version: 1,
      model_id: MODEL_ID,
      architecture_id: ARCHITECTURE_ID,
      created_at: new Date().toISOString(),
      vocabulary: {
        id: vocabulary.vocabulary_id,
        size: vocabulary.vocabulary_size,
        pad_id: padId,
        reserved_tokens: vocabulary.reserved_tokens
      },
      dimensions: {
        embedding_dim: CONFIG.embedding_dim,
        hidden_dim: CONFIG.hidden_dim,
        sequence_length: CONFIG.sequence_length,
        output_classes: vocabulary.vocabulary_size
      },
      configuration: CONFIG,
      parameter_count: parameterCount,
      best_epoch: bestEpoch,
      epochs_completed: history.length,
      metrics: {
        validation: bestValidationMetrics,
        test: testMetrics,
        v0_1_test_cross_entropy: V0_1_TEST_CROSS_ENTROPY,
        unigram_test_cross_entropy: UNIGRAM_TEST_CROSS_ENTROPY,
        beats_v0_1_test_baseline: testMetrics.cross_entropy < V0_1_TEST_CROSS_ENTROPY,
        beats_unigram_test_baseline: testMetrics.cross_entropy < UNIGRAM_TEST_CROSS_ENTROPY
      },
      weights: bestWeights
    };

    const report = {
      schema_version: 1,
      model_id: MODEL_ID,
      architecture_id: ARCHITECTURE_ID,
      created_at: artifact.created_at,
      backend,
      configuration: CONFIG,
      corpus: {
        corpus_id: vocabulary.corpus_id,
        vocabulary_id: vocabulary.vocabulary_id,
        vocabulary_size: vocabulary.vocabulary_size,
        training_sequences: trainSequences.length,
        validation_sequences: validationSequences.length,
        test_sequences: testSequences.length,
        training_targets: trainingTokenCount,
        validation_targets: validationTokenCount,
        test_targets: testTokenCount
      },
      parameter_count: parameterCount,
      best_epoch: bestEpoch,
      epochs_completed: history.length,
      history,
      metrics: artifact.metrics,
      runtime: {
        duration_seconds: elapsedSeconds,
        memory: {
          num_tensors: memory.numTensors,
          num_bytes: memory.numBytes
        }
      }
    };

    writeJsonAtomically(path.join(ARTIFACT_DIR, 'best-model.json'), artifact);
    writeJsonAtomically(path.join(ARTIFACT_DIR, 'training-report.json'), report);
    const artifactHash = crypto.createHash('sha256')
      .update(fs.readFileSync(path.join(ARTIFACT_DIR, 'best-model.json')))
      .digest('hex');

    console.log('[Amelio] Training complete. Best epoch: ' + bestEpoch +
      '; test cross-entropy: ' + testMetrics.cross_entropy.toFixed(6) +
      '; perplexity: ' + testMetrics.perplexity.toFixed(6) + '.');
    console.log('[Amelio] Parameter count: ' + parameterCount +
      '; checkpoint SHA-256: ' + artifactHash + '.');
    console.log('[Amelio] Run npm run verify:rnn-artifact to verify the exported checkpoint.');
  } finally {
    optimizer.dispose();
    disposeModel(model);
  }
}

if (require.main === module) {
  main().catch(error => {
    console.error('[Amelio] Training failed: ' + error.stack);
    process.exitCode = 1;
  });
}

module.exports = { CONFIG, makeBatch, evaluateSequences };
