'use strict';

// Tests intentionally use the portable TensorFlow.js CPU backend.
process.env.AMELIO_TF_BACKEND = 'cpu';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadVocabulary } = require('../src/corpus');
const { buildSequences } = require('../src/rnn-corpus');
const {
  tf,
  createSimpleRnnModel,
  batchLoss,
  trainBatch,
  disposeModel
} = require('../src/simple-rnn');
const { generate } = require('../scripts/generate-rnn-v0.2');
const { initializeBackend } = require('../src/tf-runtime');

test('sequence construction preserves document boundaries and pads only the final chunk', () => {
  const documents = [
    { id: 'doc-a', tokenIds: [0, 3, 4, 5, 1] },
    { id: 'doc-b', tokenIds: [0, 6, 7, 1] }
  ];
  const sequences = buildSequences(documents, 8, 3);

  assert.equal(sequences.length, 3);
  assert.equal(sequences[0].documentId, 'doc-a');
  assert.deepEqual(Array.from(sequences[0].inputs), [0, 3, 4]);
  assert.deepEqual(Array.from(sequences[0].targets), [3, 4, 5]);
  assert.equal(sequences[0].validLength, 3);
  assert.equal(sequences[1].documentId, 'doc-a');
  assert.deepEqual(Array.from(sequences[1].inputs), [5, 8, 8]);
  assert.deepEqual(Array.from(sequences[1].targets), [1, 8, 8]);
  assert.equal(sequences[1].validLength, 1);
  assert.equal(sequences[2].documentId, 'doc-b');
  assert.deepEqual(Array.from(sequences[2].inputs), [0, 6, 7]);
  assert.deepEqual(Array.from(sequences[2].targets), [6, 7, 1]);
});

test('PAD positions do not contribute to the loss', async () => {
  await initializeBackend();
  const model = createSimpleRnnModel(4, { embeddingDim: 3, hiddenDim: 4 }, 42);
  const shortInputs = tf.tensor2d([0, 1], [1, 2], 'int32');
  const shortTargets = tf.tensor2d([1, 2], [1, 2], 'int32');
  const paddedInputs = tf.tensor2d([0, 1, 4, 4], [1, 4], 'int32');
  const paddedTargets = tf.tensor2d([1, 2, 4, 4], [1, 4], 'int32');
  try {
    const shortLoss = batchLoss(model, shortInputs, shortTargets, 4);
    const paddedLoss = batchLoss(model, paddedInputs, paddedTargets, 4);
    assert.ok(Math.abs(shortLoss.dataSync()[0] - paddedLoss.dataSync()[0]) < 1e-6);
    shortLoss.dispose();
    paddedLoss.dispose();
  } finally {
    shortInputs.dispose();
    shortTargets.dispose();
    paddedInputs.dispose();
    paddedTargets.dispose();
    disposeModel(model);
  }
});

test('one training step updates the embedding and every Simple RNN weight', async () => {
  await initializeBackend();
  const model = createSimpleRnnModel(4, { embeddingDim: 3, hiddenDim: 4 }, 42);
  const inputs = tf.tensor2d([0, 1, 2, 4, 1, 2], [2, 3], 'int32');
  const targets = tf.tensor2d([1, 2, 3, 4, 2, 3], [2, 3], 'int32');
  const optimizer = tf.train.adam(0.001);
  const before = model.trainableVariables.map(variable => Array.from(variable.dataSync()));

  try {
    const result = trainBatch(model, inputs, targets, optimizer, 1.0, 4);
    assert.ok(Number.isFinite(result.loss));
    assert.ok(Number.isFinite(result.gradient_norm));
    for (let index = 0; index < model.trainableVariables.length; index++) {
      const after = Array.from(model.trainableVariables[index].dataSync());
      assert.ok(after.some((value, position) => value !== before[index][position]),
        'Expected a gradient update for variable ' + model.trainableVariables[index].name);
    }
  } finally {
    inputs.dispose();
    targets.dispose();
    optimizer.dispose();
    disposeModel(model);
  }
});

test('generation is deterministic and never exposes reserved tokens', () => {
  const vocabulary = loadVocabulary();
  const size = vocabulary.vocabulary_size;
  const dimensions = { embedding_dim: 2, hidden_dim: 2 };
  const artifact = {
    model_id: 'amelio-v0.2-simple-rnn',
    architecture_id: 'character_embedding_simple_rnn',
    vocabulary: { id: vocabulary.vocabulary_id, size },
    dimensions,
    weights: {
      embedding: { shape: [size, 2], values: new Array(size * 2).fill(0.01) },
      input_kernel: { shape: [2, 2], values: [0, 0, 0, 0] },
      recurrent_kernel: { shape: [2, 2], values: [0, 0, 0, 0] },
      hidden_bias: { shape: [2], values: [0, 0] },
      output_kernel: { shape: [2, size], values: new Array(2 * size).fill(0) },
      output_bias: {
        shape: [size],
        values: Array.from({ length: size }, (_, index) =>
          index === vocabulary.reserved_tokens.BOS || index === vocabulary.reserved_tokens.UNK ? 100 :
          index === vocabulary.reserved_tokens.EOS ? -100 : index === vocabulary.token_to_id.a ? 10 : -10)
      }
    }
  };
  const options = { seed: 42, maxLength: 8, temperature: 1 };
  const first = generate(artifact, vocabulary, options);
  const second = generate(artifact, vocabulary, options);
  assert.equal(first, second);
  assert.equal(first, 'a'.repeat(8));
});
