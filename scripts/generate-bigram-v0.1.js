#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { seededRandom } = require('../src/bigram');
const { ROOT, CLEANED_DIR, loadVocabulary } = require('../src/corpus');

function generate(artifact, vocabulary, options = {}) {
  const temperature = options.temperature === undefined ? 1 : Number(options.temperature);
  const maxLength = Math.min(512, Math.max(0, Number(options.maxLength === undefined ? 200 : options.maxLength)));
  const greedy = options.greedy === true;
  const random = seededRandom(options.seed === undefined ? 42 : options.seed);
  if (!(temperature > 0) || !Number.isFinite(temperature)) throw new Error('Temperature must be a positive finite number.');
  const size = vocabulary.vocabulary_size;
  const matrix = artifact.matrix.values;
  if (matrix.length !== size * size) throw new Error('Artifact matrix dimensions do not match vocabulary.');
  let current = vocabulary.reserved_tokens.BOS;
  if (options.start !== undefined && options.start !== '') {
    const chars = Array.from(String(options.start));
    if (chars.length !== 1) throw new Error('Starting context must be exactly one Unicode code point.');
    current = Object.prototype.hasOwnProperty.call(vocabulary.token_to_id, chars[0]) ? vocabulary.token_to_id[chars[0]] : vocabulary.reserved_tokens.UNK;
  }
  let output = '';
  for (let step = 0; step < maxLength; step++) {
    const row = matrix.slice(current * size, (current + 1) * size);
    const scaled = new Float64Array(size);
    let max = -Infinity;
    for (let i = 0; i < size; i++) {
      scaled[i] = (i === vocabulary.reserved_tokens.BOS || i === vocabulary.reserved_tokens.UNK) ? -Infinity : row[i] / temperature;
      if (scaled[i] > max) max = scaled[i];
    }
    let total = 0;
    for (let i = 0; i < size; i++) {
      scaled[i] = Number.isFinite(scaled[i]) ? Math.exp(scaled[i] - max) : 0;
      total += scaled[i];
    }
    if (!(total > 0)) break;
    let next = -1;
    if (greedy) {
      let best = -Infinity;
      for (let i = 0; i < size; i++) if (scaled[i] > best) { best = scaled[i]; next = i; }
    } else {
      let threshold = random() * total;
      for (let i = 0; i < size; i++) { threshold -= scaled[i]; if (threshold <= 0) { next = i; break; } }
      if (next < 0) next = size - 1;
    }
    if (next === vocabulary.reserved_tokens.EOS) break;
    output += vocabulary.tokens[next];
    current = next;
  }
  return output;
}

function main() {
  const artifactPath = path.join(ROOT, 'artifacts/amelio-v0.1-bigram/best-model.json');
  if (!fs.existsSync(artifactPath)) throw new Error('Model artifact not found. Run npm run train:bigram first.');
  const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
  const vocabulary = loadVocabulary();
  const output = generate(artifact, vocabulary, { temperature: Number(process.env.TEMPERATURE || 1), maxLength: Number(process.env.MAX_LENGTH || 200), greedy: process.env.GREEDY === '1', seed: Number(process.env.SEED || 42), start: process.env.START });
  process.stdout.write(output + '\n');
}

if (require.main === module) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { generate };
