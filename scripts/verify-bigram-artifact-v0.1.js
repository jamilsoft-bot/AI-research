#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { ROOT, CLEANED_DIR, loadVocabulary } = require('../src/corpus');
const { generate } = require('./generate-bigram-v0.1');

const ARTIFACT_DIR = path.join(ROOT, 'artifacts/amelio-v0.1-bigram');
const MODEL_PATH = path.join(ARTIFACT_DIR, 'best-model.json');
const REPORT_PATH = path.join(ARTIFACT_DIR, 'training-report.json');

function fail(message) {
  throw new Error('[Amelio artifact verification] ' + message);
}

function readJson(filePath) {
  if (!fs.existsSync(filePath)) fail('Missing file: ' + path.relative(ROOT, filePath));
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    fail('Invalid JSON in ' + path.relative(ROOT, filePath) + ': ' + error.message);
  }
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function finiteNumber(value, label) {
  if (typeof value !== 'number' || !Number.isFinite(value)) fail(label + ' must be a finite number.');
}

function verify() {
  const artifact = readJson(MODEL_PATH);
  const report = readJson(REPORT_PATH);
  const vocabulary = loadVocabulary();
  const expectedManifestHash = sha256(path.join(ROOT, 'data/corpora/amelio-v0.1-en/manifest.json'));
  const expectedVocabularyHash = sha256(path.join(CLEANED_DIR, 'vocabulary.json'));

  if (artifact.schema_version !== 1) fail('Unsupported artifact schema_version.');
  if (artifact.model_id !== 'amelio-v0.1-bigram') fail('Unexpected model_id.');
  if (artifact.architecture_id !== 'character_bigram') fail('Unexpected architecture_id.');
  if (artifact.vocabulary_id !== vocabulary.vocabulary_id) fail('Vocabulary ID does not match this repository.');
  if (artifact.vocabulary_size !== vocabulary.vocabulary_size) fail('Vocabulary size does not match this repository.');
  if (JSON.stringify(artifact.reserved_tokens) !== JSON.stringify(vocabulary.reserved_tokens)) fail('Reserved token IDs do not match.');
  if (artifact.normalization_profile !== 'amelio-char-v1') fail('Unexpected normalization profile.');
  if (artifact.corpus_manifest_sha256 !== expectedManifestHash) fail('Corpus manifest hash mismatch.');
  if (artifact.vocabulary_file_sha256 !== expectedVocabularyHash) fail('Vocabulary file hash mismatch.');

  const matrix = artifact.matrix;
  const expectedValues = vocabulary.vocabulary_size * vocabulary.vocabulary_size;
  if (!matrix || matrix.name !== 'transition_logits' || matrix.dtype !== 'float32') fail('Invalid transition matrix metadata.');
  if (!Array.isArray(matrix.shape) || matrix.shape[0] !== vocabulary.vocabulary_size || matrix.shape[1] !== vocabulary.vocabulary_size) fail('Transition matrix shape mismatch.');
  if (!Array.isArray(matrix.values) || matrix.values.length !== expectedValues) fail('Transition matrix value count mismatch.');
  for (let i = 0; i < matrix.values.length; i++) finiteNumber(matrix.values[i], 'matrix.values[' + i + ']');

  const training = artifact.training;
  if (!training || !Array.isArray(training.history) || training.history.length === 0) fail('Training history is missing.');
  if (training.epochs_completed !== training.history.length) fail('Training epoch count does not match history.');
  if (!Number.isInteger(training.best_epoch) || training.best_epoch < 1 || training.best_epoch > training.epochs_completed) fail('Invalid best_epoch.');
  if (training.learning_rate !== 0.01 || training.batch_size !== 256 || training.max_epochs !== 100 || training.patience !== 8 || training.seed !== 42) fail('Training configuration differs from the approved v0.1 configuration.');

  let bestValidation = Infinity;
  let bestHistoryEpoch = 0;
  for (const record of training.history) {
    finiteNumber(record.train_cross_entropy, 'train_cross_entropy');
    finiteNumber(record.validation && record.validation.cross_entropy, 'validation.cross_entropy');
    finiteNumber(record.train_perplexity, 'train_perplexity');
    finiteNumber(record.validation && record.validation.perplexity, 'validation.perplexity');
    if (record.validation.cross_entropy < bestValidation) {
      bestValidation = record.validation.cross_entropy;
      bestHistoryEpoch = record.epoch;
    }
  }
  if (bestHistoryEpoch !== training.best_epoch) fail('best_epoch does not identify the lowest validation loss.');

  if (report.model_id !== artifact.model_id) fail('Training report model_id mismatch.');
  if (report.best_epoch !== training.best_epoch || report.epochs_completed !== training.epochs_completed) fail('Training report epoch metadata mismatch.');
  if (report.beats_unigram_baseline !== true) fail('Held-out test did not beat the unigram baseline.');
  finiteNumber(report.test && report.test.cross_entropy, 'test.cross_entropy');
  finiteNumber(report.test && report.test.perplexity, 'test.perplexity');
  finiteNumber(report.test_unigram_baseline && report.test_unigram_baseline.cross_entropy, 'test_unigram_baseline.cross_entropy');
  if (!(report.test.cross_entropy < report.test_unigram_baseline.cross_entropy)) fail('Held-out test cross-entropy is not below the unigram baseline.');
  if (report.test.cross_entropy !== undefined && report.test.transitions !== training.test_transitions) fail('Test transition count mismatch.');

  const samplingOptions = { temperature: 1, maxLength: 128, seed: 42 };
  const sampleA = generate(artifact, vocabulary, samplingOptions);
  const sampleB = generate(artifact, vocabulary, samplingOptions);
  if (sampleA !== sampleB) fail('Seeded sampling is not deterministic.');
  const greedyA = generate(artifact, vocabulary, { greedy: true, maxLength: 128 });
  const greedyB = generate(artifact, vocabulary, { greedy: true, maxLength: 128 });
  if (greedyA !== greedyB) fail('Greedy generation is not deterministic.');

  return {
    status: 'passed',
    model_id: artifact.model_id,
    architecture_id: artifact.architecture_id,
    vocabulary_size: artifact.vocabulary_size,
    matrix_shape: matrix.shape,
    matrix_values: matrix.values.length,
    best_epoch: training.best_epoch,
    epochs_completed: training.epochs_completed,
    test_cross_entropy: report.test.cross_entropy,
    test_perplexity: report.test.perplexity,
    unigram_test_cross_entropy: report.test_unigram_baseline.cross_entropy,
    beats_unigram_baseline: report.beats_unigram_baseline,
    seeded_generation_deterministic: true,
    greedy_generation_deterministic: true,
    model_artifact_bytes: fs.statSync(MODEL_PATH).size,
    training_report_bytes: fs.statSync(REPORT_PATH).size
  };
}

if (require.main === module) {
  try {
    const result = verify();
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error.stack || error);
    process.exitCode = 1;
  }
}

module.exports = { verify };
