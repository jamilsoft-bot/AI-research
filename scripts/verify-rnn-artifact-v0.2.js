#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadVocabulary } = require('../src/corpus');
const { generate } = require('./generate-rnn-v0.2');

const ARTIFACT_DIR = path.join(ROOT, 'artifacts/amelio-v0.2-simple-rnn');
const EXPECTED_PARAMETER_COUNT = 35259;
const EXPECTED_CONFIG = {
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

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function verify() {
  const artifactPath = path.join(ARTIFACT_DIR, 'best-model.json');
  const reportPath = path.join(ARTIFACT_DIR, 'training-report.json');
  assert(fs.existsSync(artifactPath), 'Missing best-model.json.');
  assert(fs.existsSync(reportPath), 'Missing training-report.json.');

  const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  const vocabulary = loadVocabulary();

  assert(artifact.schema_version === 1, 'Unsupported artifact schema version.');
  assert(artifact.model_id === 'amelio-v0.2-simple-rnn', 'Unexpected model ID.');
  assert(artifact.architecture_id === 'character_embedding_simple_rnn', 'Unexpected architecture ID.');
  assert(artifact.vocabulary.id === vocabulary.vocabulary_id, 'Vocabulary ID mismatch.');
  assert(artifact.vocabulary.size === vocabulary.vocabulary_size, 'Vocabulary size mismatch.');
  assert(artifact.vocabulary.pad_id === vocabulary.vocabulary_size, 'PAD ID mismatch.');
  assert(artifact.dimensions.embedding_dim === 32, 'Embedding dimension mismatch.');
  assert(artifact.dimensions.hidden_dim === 128, 'Hidden dimension mismatch.');
  assert(artifact.dimensions.sequence_length === 64, 'Sequence length mismatch.');
  assert(artifact.dimensions.output_classes === vocabulary.vocabulary_size, 'Output class count mismatch.');
  assert(artifact.parameter_count === EXPECTED_PARAMETER_COUNT, 'Parameter count mismatch.');

  for (const [key, expected] of Object.entries(EXPECTED_CONFIG)) {
    assert(artifact.configuration[key] === expected, 'Configuration mismatch: ' + key);
  }

  const shapes = {
    embedding: [91, 32],
    input_kernel: [32, 128],
    recurrent_kernel: [128, 128],
    hidden_bias: [128],
    output_kernel: [128, 91],
    output_bias: [91]
  };
  let parameterCount = 0;
  for (const [name, shape] of Object.entries(shapes)) {
    const weight = artifact.weights && artifact.weights[name];
    assert(weight, 'Missing weight: ' + name);
    assert(JSON.stringify(weight.shape) === JSON.stringify(shape), 'Shape mismatch: ' + name);
    const expectedLength = shape.reduce((product, dimension) => product * dimension, 1);
    assert(Array.isArray(weight.values) && weight.values.length === expectedLength,
      'Value count mismatch: ' + name);
    assert(weight.values.every(Number.isFinite), 'Non-finite values in ' + name);
    parameterCount += weight.values.length;
  }
  assert(parameterCount === EXPECTED_PARAMETER_COUNT, 'Computed parameter count mismatch.');

  assert(report.model_id === artifact.model_id, 'Training report model ID mismatch.');
  assert(report.architecture_id === artifact.architecture_id, 'Training report architecture mismatch.');
  assert(report.parameter_count === EXPECTED_PARAMETER_COUNT, 'Training report parameter count mismatch.');
  assert(report.best_epoch === artifact.best_epoch, 'Training report best epoch mismatch.');
  assert(report.epochs_completed === artifact.epochs_completed, 'Training report epoch count mismatch.');
  assert(report.metrics.test.cross_entropy === artifact.metrics.test.cross_entropy,
    'Test metric mismatch between artifact and report.');
  assert(Number.isFinite(artifact.metrics.test.cross_entropy), 'Test cross-entropy is not finite.');
  assert(Number.isFinite(artifact.metrics.test.perplexity), 'Test perplexity is not finite.');

  const greedyA = generate(artifact, vocabulary, { greedy: true, maxLength: 80 });
  const greedyB = generate(artifact, vocabulary, { greedy: true, maxLength: 80 });
  const sampledA = generate(artifact, vocabulary, { seed: 42, temperature: 1, maxLength: 80 });
  const sampledB = generate(artifact, vocabulary, { seed: 42, temperature: 1, maxLength: 80 });
  assert(greedyA === greedyB, 'Greedy generation is not deterministic.');
  assert(sampledA === sampledB, 'Seeded sampling is not deterministic.');

  const result = {
    valid: true,
    model_id: artifact.model_id,
    architecture_id: artifact.architecture_id,
    vocabulary_size: vocabulary.vocabulary_size,
    parameter_count: parameterCount,
    best_epoch: artifact.best_epoch,
    epochs_completed: artifact.epochs_completed,
    test_cross_entropy: artifact.metrics.test.cross_entropy,
    test_perplexity: artifact.metrics.test.perplexity,
    beats_v0_1_test_baseline: artifact.metrics.beats_v0_1_test_baseline,
    beats_unigram_test_baseline: artifact.metrics.beats_unigram_test_baseline,
    deterministic_greedy_generation: true,
    deterministic_seeded_generation: true
  };
  console.log(JSON.stringify(result, null, 2));
  return result;
}

if (require.main === module) {
  try {
    verify();
  } catch (error) {
    console.error('[Amelio] Artifact verification failed: ' + error.message);
    process.exitCode = 1;
  }
}

module.exports = { verify, EXPECTED_CONFIG, EXPECTED_PARAMETER_COUNT };
