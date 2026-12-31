'use strict';

// Unit tests deliberately use the portable CPU backend, regardless of the host runtime.
process.env.AMELIO_TF_BACKEND = 'cpu';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadVocabulary, encodeDocument } = require('../src/corpus');
const { generate } = require('../scripts/generate-bigram-v0.1');

test('document encoding uses BOS and EOS and Unicode code points', () => {
  const vocabulary = loadVocabulary();
  const ids = encodeDocument('Aé', vocabulary);
  assert.equal(ids[0], vocabulary.reserved_tokens.BOS);
  assert.equal(ids[ids.length - 1], vocabulary.reserved_tokens.EOS);
  assert.equal(ids.length, 4);
  assert.equal(ids[1], vocabulary.token_to_id.A);
  assert.equal(ids[2], vocabulary.token_to_id['é']);
});

test('generation is deterministic with a fixed sampling seed', () => {
  const vocabulary = loadVocabulary();
  const size = vocabulary.vocabulary_size;
  const values = new Array(size * size).fill(-10);
  for (let row = 0; row < size; row++) values[row * size + vocabulary.token_to_id.a] = 2;
  values[vocabulary.token_to_id.a * size + vocabulary.reserved_tokens.EOS] = 3;
  const artifact = { matrix: { values } };
  const options = { temperature: 1, maxLength: 20, seed: 42 };
  assert.equal(generate(artifact, vocabulary, options), generate(artifact, vocabulary, options));
});

test('generation masks BOS and UNK from visible output', () => {
  const vocabulary = loadVocabulary();
  const size = vocabulary.vocabulary_size;
  const values = new Array(size * size).fill(-20);
  for (let row = 0; row < size; row++) {
    values[row * size + vocabulary.reserved_tokens.BOS] = 100;
    values[row * size + vocabulary.reserved_tokens.UNK] = 100;
    values[row * size + vocabulary.reserved_tokens.EOS] = 1;
  }
  const artifact = { matrix: { values } };
  const output = generate(artifact, vocabulary, { greedy: true, maxLength: 8 });
  assert.equal(output, '');
});
test('Bigram loss supports gradients on the TensorFlow.js CPU backend', async () => {
  const { tf, initializeBackend } = require('../src/tf-runtime');
  const { createBigramModel, batchLoss } = require('../src/bigram');
  const backend = await initializeBackend();
  assert.equal(backend.accelerator, 'cpu');
  const model = createBigramModel(4, 42);
  const inputs = tf.tensor1d([0, 1, 2, 1], 'int32');
  const targets = tf.tensor1d([1, 2, 3, 0], 'int32');
  const before = Array.from(model.logits.dataSync());
  const optimizer = tf.train.adam(0.01);
  const loss = optimizer.minimize(() => batchLoss(model, inputs, targets), true);
  assert.ok(loss);
  assert.ok(Number.isFinite(loss.dataSync()[0]));
  const after = Array.from(model.logits.dataSync());
  assert.ok(after.some((value, index) => value !== before[index]));
  loss.dispose();
  inputs.dispose();
  targets.dispose();
  optimizer.dispose();
  model.logits.dispose();
});
