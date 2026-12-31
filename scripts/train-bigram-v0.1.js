#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { performance } = require('node:perf_hooks');
const { tf, initializeBackend } = require('../src/tf-runtime');
const { createBigramModel, batchLoss, evaluateTransitions, seededRandom } = require('../src/bigram');
const { ROOT, CLEANED_DIR, loadVocabulary, loadSplit, transitionsFromDocuments } = require('../src/corpus');

const CONFIG = { seed: 42, learning_rate: 0.01, batch_size: 256, max_epochs: 100, patience: 8, max_generation_length: 512 };
const OUTPUT_DIR = path.join(ROOT, 'artifacts/amelio-v0.1-bigram');

function shuffledIndices(length, random) {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function unigramBaseline(trainingTargets, evaluationTargets, vocabularySize) {
  const counts = new Float64Array(vocabularySize);
  for (const id of trainingTargets) counts[id]++;
  const denominator = trainingTargets.length + vocabularySize;
  let loss = 0;
  for (const id of evaluationTargets) loss -= Math.log((counts[id] + 1) / denominator);
  const crossEntropy = loss / evaluationTargets.length;
  return { cross_entropy: crossEntropy, perplexity: Math.exp(crossEntropy), smoothing: 'add-one', evaluation_transitions: evaluationTargets.length };
}

function formatDuration(milliseconds) {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  return hours ? hours + 'h ' + minutes + 'm' : minutes + 'm ' + remainder + 's';
}

async function main() {
  const runStarted = performance.now();
  console.log('[Amelio] Selecting TensorFlow.js training backend...');
  const backendInfo = await initializeBackend();
  console.log('[Amelio] Runtime: ' + backendInfo.runtime_package + '; backend: ' + backendInfo.backend +
    '; accelerator: ' + backendInfo.accelerator + '.');
  if (backendInfo.fallback_reason) {
    console.warn('[Amelio] GPU unavailable; using CPU fallback: ' + backendInfo.fallback_reason);
  }

  console.log('[Amelio] Loading vocabulary and corpus splits...');
  const vocabulary = loadVocabulary();
  const train = transitionsFromDocuments(loadSplit('train', vocabulary));
  const validation = transitionsFromDocuments(loadSplit('validation', vocabulary));
  const test = transitionsFromDocuments(loadSplit('test', vocabulary));
  if (!train.count || !validation.count || !test.count) throw new Error('All corpus splits must contain transitions.');

  const batchesPerEpoch = Math.ceil(train.count / CONFIG.batch_size);
  console.log('[Amelio] Corpus ready: ' + train.count.toLocaleString() + ' training transitions, ' +
    validation.count.toLocaleString() + ' validation, ' + test.count.toLocaleString() + ' test.');
  console.log('[Amelio] Vocabulary: ' + vocabulary.vocabulary_size + ' tokens; batches per epoch: ' +
    batchesPerEpoch.toLocaleString() + '; batch size: ' + CONFIG.batch_size + '.');
  console.log('[Amelio] Starting local training. Progress and estimated time will be reported during each epoch.');

  const model = createBigramModel(vocabulary.vocabulary_size, CONFIG.seed);
  const optimizer = tf.train.adam(CONFIG.learning_rate);
  const random = seededRandom(CONFIG.seed);
  const trainUnigramBaseline = unigramBaseline(train.targets, train.targets, vocabulary.vocabulary_size);
  const testUnigramBaseline = unigramBaseline(train.targets, test.targets, vocabulary.vocabulary_size);
  let bestValidation = Infinity;
  let bestEpoch = 0;
  let epochsWithoutImprovement = 0;
  let bestWeights = null;
  const history = [];

  for (let epoch = 1; epoch <= CONFIG.max_epochs; epoch++) {
    const epochStarted = performance.now();
    const order = shuffledIndices(train.count, random);
    let epochLoss = 0;
    let seen = 0;
    let lastProgressAt = 0;

    for (let start = 0; start < order.length; start += CONFIG.batch_size) {
      const size = Math.min(CONFIG.batch_size, order.length - start);
      // Fill typed arrays directly; avoid allocating slice() and map() arrays for every batch.
      const xValues = new Int32Array(size);
      const yValues = new Int32Array(size);
      for (let offset = 0; offset < size; offset++) {
        const sourceIndex = order[start + offset];
        xValues[offset] = train.inputs[sourceIndex];
        yValues[offset] = train.targets[sourceIndex];
      }
      const x = tf.tensor1d(xValues, 'int32');
      const y = tf.tensor1d(yValues, 'int32');
      const loss = optimizer.minimize(() => batchLoss(model, x, y), true);
      if (!loss) throw new Error('Optimizer did not return a loss tensor.');
      const value = loss.dataSync()[0];
      if (!Number.isFinite(value)) throw new Error('Non-finite training loss at epoch ' + epoch);
      epochLoss += value * size;
      seen += size;
      x.dispose(); y.dispose(); loss.dispose();

      const completedBatches = Math.floor(start / CONFIG.batch_size) + 1;
      if (completedBatches === 1 || completedBatches - lastProgressAt >= 100 || completedBatches === batchesPerEpoch) {
        lastProgressAt = completedBatches;
        const elapsed = performance.now() - epochStarted;
        const estimatedTotal = elapsed / completedBatches * batchesPerEpoch;
        const remaining = Math.max(0, estimatedTotal - elapsed);
        const percent = (completedBatches / batchesPerEpoch * 100).toFixed(1);
        console.log('[Amelio] Epoch ' + epoch + '/' + CONFIG.max_epochs + ' — ' + percent + '% (' +
          completedBatches.toLocaleString() + '/' + batchesPerEpoch.toLocaleString() + ' batches), elapsed ' +
          formatDuration(elapsed) + ', estimated remaining ' + formatDuration(remaining) + '.');
      }
    }

    const trainLoss = epochLoss / seen;
    console.log('[Amelio] Evaluating validation split...');
    const validationMetrics = evaluateTransitions(model, validation.inputs, validation.targets);
    if (!Number.isFinite(validationMetrics.cross_entropy)) throw new Error('Non-finite validation loss.');
    const record = { epoch, train_cross_entropy: trainLoss, train_perplexity: Math.exp(trainLoss), validation: validationMetrics };
    history.push(record);
    console.log(JSON.stringify(record));

    if (validationMetrics.cross_entropy < bestValidation) {
      bestValidation = validationMetrics.cross_entropy;
      bestEpoch = epoch;
      epochsWithoutImprovement = 0;
      bestWeights = Array.from(model.logits.dataSync());
    } else {
      epochsWithoutImprovement++;
    }
    if (epochsWithoutImprovement >= CONFIG.patience) {
      console.log('[Amelio] Early stopping: validation loss did not improve for ' + CONFIG.patience + ' epochs.');
      break;
    }
  }

  if (!bestWeights) throw new Error('No best checkpoint was captured.');
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const artifact = {
    schema_version: 1,
    model_id: 'amelio-v0.1-bigram',
    architecture_id: 'character_bigram',
    vocabulary_id: vocabulary.vocabulary_id,
    vocabulary_size: vocabulary.vocabulary_size,
    reserved_tokens: vocabulary.reserved_tokens,
    normalization_profile: 'amelio-char-v1',
    matrix: { name: 'transition_logits', shape: [vocabulary.vocabulary_size, vocabulary.vocabulary_size], dtype: 'float32', values: bestWeights },
    generation_defaults: { temperature: 1, max_length: 512, mask_tokens: ['BOS', 'UNK'], stop_token: 'EOS' },
    training: { ...CONFIG, backend: backendInfo, best_epoch: bestEpoch, epochs_completed: history.length, baseline_unigram_train: trainUnigramBaseline, history, training_transitions: train.count, validation_transitions: validation.count, test_transitions: test.count, unigram_baseline_test: testUnigramBaseline },
    corpus_manifest_sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'data/corpora/amelio-v0.1-en/manifest.json'))).digest('hex'),
    vocabulary_file_sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(CLEANED_DIR, 'vocabulary.json'))).digest('hex'),
    source_commit: process.env.GITHUB_SHA || null
  };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'best-model.json'), JSON.stringify(artifact));
  const checkpoint = tf.tensor2d(bestWeights, [vocabulary.vocabulary_size, vocabulary.vocabulary_size]);
  model.logits.assign(checkpoint);
  checkpoint.dispose();
  console.log('[Amelio] Evaluating held-out test split...');
  const testMetrics = evaluateTransitions(model, test.inputs, test.targets);
  const summary = { model_id: artifact.model_id, backend: backendInfo, best_epoch: bestEpoch, epochs_completed: history.length, train_unigram_baseline: trainUnigramBaseline, test_unigram_baseline: testUnigramBaseline, test: testMetrics, beats_unigram_baseline: testMetrics.cross_entropy < testUnigramBaseline.cross_entropy };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'training-report.json'), JSON.stringify(summary, null, 2) + '\n');
  console.log(JSON.stringify(summary, null, 2));
  console.log('[Amelio] Training finished in ' + formatDuration(performance.now() - runStarted) + '.');
  optimizer.dispose(); model.logits.dispose();
}

main().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
