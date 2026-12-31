#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadVocabulary } = require('../src/corpus');

const ARTIFACT_PATH = path.join(ROOT, 'artifacts/amelio-v0.2-simple-rnn/best-model.json');

function seededRandom(seed) {
  let state = seed >>> 0;
  return function random() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

function validateArtifact(artifact, vocabulary) {
  if (!artifact || artifact.model_id !== 'amelio-v0.2-simple-rnn' ||
      artifact.architecture_id !== 'character_embedding_simple_rnn') {
    throw new Error('The supplied artifact is not Amelio v0.2 Simple RNN.');
  }
  if (!artifact.vocabulary || artifact.vocabulary.id !== vocabulary.vocabulary_id ||
      artifact.vocabulary.size !== vocabulary.vocabulary_size) {
    throw new Error('Artifact vocabulary does not match the approved corpus vocabulary.');
  }
  if (!artifact.weights || !artifact.dimensions) {
    throw new Error('Artifact weights or dimensions are missing.');
  }
}

function chooseToken(logits, vocabulary, options, random) {
  const blocked = new Set([
    vocabulary.reserved_tokens.BOS,
    vocabulary.reserved_tokens.UNK
  ]);
  let maxIndex = -1;
  let maxValue = -Infinity;

  for (let index = 0; index < logits.length; index++) {
    if (blocked.has(index)) continue;
    if (logits[index] > maxValue) {
      maxValue = logits[index];
      maxIndex = index;
    }
  }

  if (maxIndex < 0) throw new Error('No valid output token is available.');
  if (options.greedy) return maxIndex;

  const temperature = options.temperature;
  if (!(temperature > 0) || !Number.isFinite(temperature)) {
    throw new Error('Temperature must be a positive finite number.');
  }

  let total = 0;
  const probabilities = new Float64Array(logits.length);
  for (let index = 0; index < logits.length; index++) {
    if (blocked.has(index)) continue;
    const probability = Math.exp((logits[index] - maxValue) / temperature);
    probabilities[index] = probability;
    total += probability;
  }
  if (!(total > 0) || !Number.isFinite(total)) return maxIndex;

  let threshold = random() * total;
  for (let index = 0; index < probabilities.length; index++) {
    threshold -= probabilities[index];
    if (threshold <= 0 && probabilities[index] > 0) return index;
  }
  return maxIndex;
}

function generate(artifact, vocabulary, options = {}) {
  validateArtifact(artifact, vocabulary);

  const temperature = options.temperature === undefined ? 1 : Number(options.temperature);
  const maxLength = options.maxLength === undefined ? 512 : Number(options.maxLength);
  const seed = options.seed === undefined ? 42 : Number(options.seed);
  const greedy = options.greedy === true;

  if (!(temperature > 0) || !Number.isFinite(temperature)) {
    throw new Error('Temperature must be a positive finite number.');
  }
  if (!Number.isInteger(maxLength) || maxLength < 1 || maxLength > 512) {
    throw new Error('maxLength must be an integer between 1 and 512.');
  }
  if (!Number.isInteger(seed)) throw new Error('seed must be an integer.');

  const model = artifact.dimensions;
  const weights = artifact.weights;
  const vocabularySize = vocabulary.vocabulary_size;
  const embeddingDim = model.embedding_dim;
  const hiddenDim = model.hidden_dim;
  const embedding = weights.embedding.values;
  const inputKernel = weights.input_kernel.values;
  const recurrentKernel = weights.recurrent_kernel.values;
  const hiddenBias = weights.hidden_bias.values;
  const outputKernel = weights.output_kernel.values;
  const outputBias = weights.output_bias.values;

  const hidden = new Float64Array(hiddenDim);
  const nextHidden = new Float64Array(hiddenDim);
  const logits = new Float64Array(vocabularySize);
  const random = seededRandom(seed);

  let currentToken = vocabulary.reserved_tokens.BOS;
  let output = '';

  if (options.startCharacter !== undefined && options.startCharacter !== null && options.startCharacter !== '') {
    const characters = Array.from(String(options.startCharacter));
    if (characters.length !== 1) throw new Error('startCharacter must be exactly one Unicode code point.');
    const id = vocabulary.token_to_id[characters[0]];
    if (!Number.isInteger(id) || id < 3) {
      throw new Error('startCharacter must be a character in the approved vocabulary.');
    }
    currentToken = id;
    output = characters[0];
  }

  for (let generated = 0; generated < maxLength; generated++) {
    const embeddingOffset = currentToken * embeddingDim;
    for (let h = 0; h < hiddenDim; h++) {
      let sum = hiddenBias[h];
      for (let d = 0; d < embeddingDim; d++) {
        sum += embedding[embeddingOffset + d] * inputKernel[d * hiddenDim + h];
      }
      for (let previous = 0; previous < hiddenDim; previous++) {
        sum += hidden[previous] * recurrentKernel[previous * hiddenDim + h];
      }
      nextHidden[h] = Math.tanh(sum);
    }
    hidden.set(nextHidden);

    for (let token = 0; token < vocabularySize; token++) {
      let sum = outputBias[token];
      for (let h = 0; h < hiddenDim; h++) {
        sum += hidden[h] * outputKernel[h * vocabularySize + token];
      }
      logits[token] = sum;
    }

    const nextToken = chooseToken(logits, vocabulary, { greedy, temperature }, random);
    if (nextToken === vocabulary.reserved_tokens.EOS) break;

    const visibleToken = vocabulary.tokens[nextToken];
    if (typeof visibleToken === 'string' && visibleToken.length > 0 &&
        !visibleToken.startsWith('<')) {
      output += visibleToken;
    }
    currentToken = nextToken;
  }

  return output;
}

function readArtifact() {
  return JSON.parse(fs.readFileSync(ARTIFACT_PATH, 'utf8'));
}

function parseArgs(argv) {
  const options = { temperature: 1, maxLength: 512, seed: 42, greedy: false };
  for (let i = 0; i < argv.length; i++) {
    const item = argv[i];
    if (item === '--greedy') options.greedy = true;
    else if (item === '--temperature') options.temperature = Number(argv[++i]);
    else if (item === '--max-length') options.maxLength = Number(argv[++i]);
    else if (item === '--seed') options.seed = Number(argv[++i]);
    else if (item === '--start') options.startCharacter = argv[++i];
    else throw new Error('Unknown argument: ' + item);
  }
  return options;
}

if (require.main === module) {
  try {
    const vocabulary = loadVocabulary();
    const artifact = readArtifact();
    const output = generate(artifact, vocabulary, parseArgs(process.argv.slice(2)));
    console.log(output);
  } catch (error) {
    console.error('[Amelio] ' + error.message);
    process.exitCode = 1;
  }
}

module.exports = { generate, validateArtifact, readArtifact, ARTIFACT_PATH };
