#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { tf, createBigramModel, batchLoss, evaluateTransitions, seededRandom } = require('../src/bigram');
const { ROOT, CLEANED_DIR, loadVocabulary, loadSplit, transitionsFromDocuments } = require('../src/corpus');

const CONFIG = { seed: 42, learning_rate: 0.01, batch_size: 256, max_epochs: 100, patience: 8, max_generation_length: 512 };
const OUTPUT_DIR = path.join(ROOT, 'artifacts/amelio-v0.1-bigram');

function shuffledIndices(length, random) {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function unigramBaseline(trainingTargets, evaluationTargets, vocabularySize) {
  const counts = new Float64Array(vocabularySize);
  for (const id of trainingTargets) counts[id]++;
  const denominator = trainingTargets.length + vocabularySize; // add-one smoothing
  let loss = 0;
  for (const id of evaluationTargets) loss -= Math.log((counts[id] + 1) / denominator);
  const crossEntropy = loss / evaluationTargets.length;
  return { cross_entropy: crossEntropy, perplexity: Math.exp(crossEntropy), smoothing: 'add-one', evaluation_transitions: evaluationTargets.length };
}

async function main() {
  await tf.setBackend('tensorflow');
  await tf.ready();
  const vocabulary = loadVocabulary();
  const train = transitionsFromDocuments(loadSplit('train', vocabulary));
  const validation = transitionsFromDocuments(loadSplit('validation', vocabulary));
  const test = transitionsFromDocuments(loadSplit('test', vocabulary));
  if (!train.count || !validation.count || !test.count) throw new Error('All corpus splits must contain transitions.');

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
    const order = shuffledIndices(train.count, random);
    let epochLoss = 0;
    let seen = 0;
    for (let start = 0; start < order.length; start += CONFIG.batch_size) {
      const selected = order.slice(start, start + CONFIG.batch_size);
      const xValues = selected.map(i => train.inputs[i]);
      const yValues = selected.map(i => train.targets[i]);
      const x = tf.tensor1d(xValues, 'int32');
      const y = tf.tensor1d(yValues, 'int32');
      const loss = optimizer.minimize(() => batchLoss(model, x, y), true);
      if (!loss) throw new Error('Optimizer did not return a loss tensor.');
      const value = loss.dataSync()[0];
      if (!Number.isFinite(value)) throw new Error('Non-finite training loss at epoch ' + epoch);
      epochLoss += value * selected.length;
      seen += selected.length;
      x.dispose(); y.dispose(); loss.dispose();
    }
    const trainLoss = epochLoss / seen;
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
    if (epochsWithoutImprovement >= CONFIG.patience) break;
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
    training: { ...CONFIG, best_epoch: bestEpoch, epochs_completed: history.length, baseline_unigram_train: trainUnigramBaseline, history, training_transitions: train.count, validation_transitions: validation.count, test_transitions: test.count, unigram_baseline_test: testUnigramBaseline },
    corpus_manifest_sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'data/corpora/amelio-v0.1-en/manifest.json'))).digest('hex'),
    vocabulary_file_sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(CLEANED_DIR, 'vocabulary.json'))).digest('hex'),
    source_commit: process.env.GITHUB_SHA || null
  };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'best-model.json'), JSON.stringify(artifact));
  const checkpoint = tf.tensor2d(bestWeights, [vocabulary.vocabulary_size, vocabulary.vocabulary_size]);
  model.logits.assign(checkpoint);
  checkpoint.dispose();
  const testMetrics = evaluateTransitions(model, test.inputs, test.targets);
  const summary = { model_id: artifact.model_id, best_epoch: bestEpoch, epochs_completed: history.length, train_unigram_baseline: trainUnigramBaseline, test_unigram_baseline: testUnigramBaseline, test: testMetrics, beats_unigram_baseline: testMetrics.cross_entropy < testUnigramBaseline.cross_entropy };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'training-report.json'), JSON.stringify(summary, null, 2) + '\n');
  console.log(JSON.stringify(summary, null, 2));
  optimizer.dispose(); model.logits.dispose();
}

main().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
