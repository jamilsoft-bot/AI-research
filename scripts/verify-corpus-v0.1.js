#!/usr/bin/env node
'use strict';

/**
 * Verify the approved Amelio v0.1 corpus and build a deterministic
 * character vocabulary from TRAIN documents only.
 *
 * Usage:
 *   node scripts/verify-corpus-v0.1.js
 *   node scripts/verify-corpus-v0.1.js --write
 *
 * --write creates vocabulary.json and integrity-report.json under cleaned/.
 * It never edits source text or manifest and never starts model training.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { TextDecoder } = require('node:util');

const ROOT = path.resolve(__dirname, '..');
const CORPUS = path.join(ROOT, 'data/corpora/amelio-v0.1-en');
const CLEANED = path.join(CORPUS, 'cleaned');
const MANIFEST_PATH = path.join(CORPUS, 'manifest.json');
const WRITE = process.argv.includes('--write');
const RESERVED = ['<BOS>', '<EOS>', '<UNK>'];

function fail(message) { throw new Error(message); }
function sha256(buffer) { return crypto.createHash('sha256').update(buffer).digest('hex'); }
function countLines(text) { return text.split('\n').length - 1; }

function readUtf8(file) {
  if (!fs.existsSync(file)) fail('Missing file: ' + path.relative(ROOT, file));
  const buffer = fs.readFileSync(file);
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(buffer); }
  catch { fail('Invalid UTF-8: ' + path.relative(ROOT, file)); }
  return { buffer, text };
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  if (manifest.corpus_id !== 'amelio-v0.1-en-public-domain-candidates') fail('Unexpected corpus_id');
  if (manifest.training_ready !== false) fail('Expected training_ready=false before this verification milestone');
  if (!manifest.rights_scope || manifest.rights_scope.target !== 'worldwide') fail('Worldwide rights-scope decision is missing');
  if (manifest.rights_scope.screening_status !== 'preliminary_only_not_worldwide_legal_clearance') fail('Expected worldwide rights screening to remain explicitly preliminary');

  const expectedSplits = {
    train: ['pg1342', 'pg98', 'pg74', 'pg55'],
    validation: ['pg11'],
    test: ['pg113']
  };
  const sourceById = new Map(manifest.sources.map(source => [source.id, source]));
  const loaded = {};
  const fileResults = [];

  for (const [split, ids] of Object.entries(expectedSplits)) {
    for (const id of ids) {
      const source = sourceById.get(id);
      if (!source) fail('Manifest is missing source ' + id);
      if (source.split !== split) fail(id + ': split mismatch (expected ' + split + ')');
      if (source.review_status !== 'human_content_review_approved') fail(id + ': human content approval missing');
      if (!source.cleaned_sha256 || !Number.isInteger(source.cleaned_bytes) || !Number.isInteger(source.cleaned_code_points) || !Number.isInteger(source.cleaned_line_count)) {
        fail(id + ': cleaned integrity metadata incomplete in manifest');
      }

      const file = path.join(ROOT, source.cleaned_file);
      const { buffer, text } = readUtf8(file);
      const actual = {
        bytes: buffer.length,
        sha256: sha256(buffer),
        code_points: Array.from(text).length,
        line_count: countLines(text)
      };
      if (actual.sha256 !== source.cleaned_sha256) fail(id + ': SHA-256 mismatch');
      if (actual.bytes !== source.cleaned_bytes) fail(id + ': byte count mismatch');
      if (actual.code_points !== source.cleaned_code_points) fail(id + ': Unicode code-point count mismatch');
      if (actual.line_count !== source.cleaned_line_count) fail(id + ': line count mismatch');
      if (text.charCodeAt(0) === 0xFEFF) fail(id + ': leading BOM remains');
      if (text.includes('\r')) fail(id + ': CR line ending remains');
      if (text !== text.normalize('NFC')) fail(id + ': text is not Unicode NFC');
      if (!text.endsWith('\n')) fail(id + ': final LF is missing');
      if (text.includes('[Illustration') || text.includes('[later editions continued')) fail(id + ': known editorial marker remains');

      loaded[id] = { split, text };
      fileResults.push({ id, split, ...actual, status: 'verified' });
    }
  }

  // Vocabulary is derived only from the four training documents.
  const trainingCharacters = new Set();
  let trainingCharacterCount = 0;
  for (const id of expectedSplits.train) {
    for (const character of Array.from(loaded[id].text)) {
      trainingCharacters.add(character);
      trainingCharacterCount++;
    }
  }
  const orderedCharacters = Array.from(trainingCharacters).sort((a, b) => {
    const ac = a.codePointAt(0), bc = b.codePointAt(0);
    return ac - bc;
  });
  const tokens = [...RESERVED, ...orderedCharacters];
  const tokenToId = Object.fromEntries(tokens.map((token, id) => [token, id]));
  const characterSet = new Set(orderedCharacters);

  function unknownStats(id) {
    const chars = Array.from(loaded[id].text);
    let unknown = 0;
    for (const character of chars) if (!characterSet.has(character)) unknown++;
    return {
      document_id: id,
      characters: chars.length,
      unknown_characters: unknown,
      unknown_rate: chars.length ? unknown / chars.length : 0
    };
  }

  const unknownRates = {
    validation: expectedSplits.validation.map(unknownStats),
    test: expectedSplits.test.map(unknownStats)
  };
  const vocab = {
    schema_version: 1,
    corpus_id: 'amelio-v0.1-en',
    vocabulary_id: 'amelio-v0.1-en-char-v1',
    construction: 'Unicode code points observed in training documents only, sorted by ascending code point; reserved tokens precede character tokens.',
    reserved_tokens: { BOS: 0, EOS: 1, UNK: 2 },
    vocabulary_size: tokens.length,
    training_character_count: trainingCharacterCount,
    tokens,
    token_to_id: tokenToId,
    splits: expectedSplits,
    source_hashes: Object.fromEntries(fileResults.map(file => [file.id, file.sha256]))
  };
  const report = {
    schema_version: 1,
    corpus_id: 'amelio-v0.1-en',
    generated_at: new Date().toISOString(),
    mode: WRITE ? 'write' : 'dry_run',
    files: fileResults,
    totals: {
      files_verified: fileResults.length,
      bytes: fileResults.reduce((sum, file) => sum + file.bytes, 0),
      code_points: fileResults.reduce((sum, file) => sum + file.code_points, 0),
      training_character_count: trainingCharacterCount,
      vocabulary_size_including_reserved: tokens.length
    },
    unknown_rates: unknownRates,
    vocabulary_sha256: sha256(Buffer.from(JSON.stringify(vocab), 'utf8')),
    training_ready: false,
    next_gate: 'Review integrity report and vocabulary metrics. This script does not grant training approval.'
  };

  if (WRITE) {
    fs.writeFileSync(path.join(CLEANED, 'vocabulary.json'), JSON.stringify(vocab, null, 2) + '\n');
    fs.writeFileSync(path.join(CLEANED, 'integrity-report.json'), JSON.stringify(report, null, 2) + '\n');
  }
  console.log(JSON.stringify({ report, vocabulary_preview: { vocabulary_size: vocab.vocabulary_size, reserved_tokens: vocab.reserved_tokens, first_character_tokens: orderedCharacters.slice(0, 20) } }, null, 2));
  if (!WRITE) console.log('Dry run only. Add --write to write vocabulary.json and integrity-report.json.');
}

try { main(); }
catch (error) {
  console.error('Corpus verification failed: ' + error.message);
  process.exitCode = 1;
}
