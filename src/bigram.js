'use strict';

// Runtime selection is shared by training and tests; CPU remains the portable fallback.
const { tf } = require('./tf-runtime');

function seededRandom(seed) {
  let state = seed >>> 0;
  return function random() {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

function createBigramModel(vocabularySize, seed = 42) {
  if (!Number.isInteger(vocabularySize) || vocabularySize < 4) throw new Error('Invalid vocabulary size.');
  const random = seededRandom(seed);
  const values = new Float32Array(vocabularySize * vocabularySize);
  for (let i = 0; i < values.length; i++) values[i] = (random() * 2 - 1) * 0.01;
  const initial = tf.tensor2d(values, [vocabularySize, vocabularySize], 'float32');
  const logits = tf.variable(initial, true, 'amelio_bigram_transition_logits');
  initial.dispose();
  return { logits, vocabularySize };
}

function batchLoss(model, inputs, targets) {
  return tf.tidy(() => {
    const rows = tf.gather(model.logits, inputs);
    const logProbabilities = tf.logSoftmax(rows);
    // One-hot selection keeps the loss differentiable across supported TensorFlow.js backends.
    const targetMask = tf.oneHot(targets, model.vocabularySize);
    const selected = tf.sum(tf.mul(logProbabilities, targetMask), 1);
    return tf.neg(tf.mean(selected));
  });
}

function evaluateTransitions(model, inputsArray, targetsArray, batchSize = 8192) {
  if (inputsArray.length !== targetsArray.length || inputsArray.length === 0) {
    throw new Error('Evaluation requires equally sized, non-empty input and target arrays.');
  }
  let weightedLoss = 0;
  let count = 0;
  for (let start = 0; start < inputsArray.length; start += batchSize) {
    const end = Math.min(start + batchSize, inputsArray.length);
    const x = tf.tensor1d(inputsArray.slice(start, end), 'int32');
    const y = tf.tensor1d(targetsArray.slice(start, end), 'int32');
    const loss = batchLoss(model, x, y);
    const value = loss.dataSync()[0];
    weightedLoss += value * (end - start);
    count += end - start;
    x.dispose(); y.dispose(); loss.dispose();
  }
  const crossEntropy = weightedLoss / count;
  return { cross_entropy: crossEntropy, perplexity: Math.exp(crossEntropy), transitions: count };
}

module.exports = { tf, createBigramModel, batchLoss, evaluateTransitions, seededRandom };
