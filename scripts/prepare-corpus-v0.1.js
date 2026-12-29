#!/usr/bin/env node
'use strict';

/**
 * Amelio v0.1 corpus review-candidate extractor.
 *
 * This tool DOES NOT produce training-ready cleaned data. It only removes the
 * outer Project Gutenberg wrapper, normalizes text, and writes review
 * candidates plus a SHA-256 audit report. Editorial matter must be reviewed
 * and removed manually before a document can enter the training corpus.
 *
 * Usage:
 *   node scripts/prepare-corpus-v0.1.js
 *   node scripts/prepare-corpus-v0.1.js --write
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { TextDecoder } = require('node:util');

const ROOT = path.resolve(__dirname, '..');
const CORPUS_DIR = path.join(ROOT, 'data/corpora/amelio-v0.1-en');
const MANIFEST_PATH = path.join(CORPUS_DIR, 'manifest.json');
const OUTPUT_DIR = path.join(CORPUS_DIR, 'review-candidates');
const WRITE = process.argv.includes('--write');

const decoder = new TextDecoder('utf-8', { fatal: true });

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function normalize(text) {
  return text
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .normalize('NFC');
}

function extractGutenbergBody(text, id) {
  const lines = text.split('\n');
  const startRe = /^\s*\*{3}\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK\b.*\*{3}\s*$/i;
  const endRe = /^\s*\*{3}\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK\b.*\*{3}\s*$/i;
  const starts = [];
  const ends = [];

  lines.forEach((line, index) => {
    if (startRe.test(line)) starts.push(index);
    if (endRe.test(line)) ends.push(index);
  });

  if (starts.length !== 1 || ends.length !== 1 || ends[0] <= starts[0]) {
    throw new Error(
      id + ': expected exactly one ordered Gutenberg START/END marker pair; found ' +
      starts.length + ' START and ' + ends.length + ' END marker(s).'
    );
  }

  const bodyLines = lines.slice(starts[0] + 1, ends[0]);
  return {
    text: bodyLines.join('\n'),
    startLine: starts[0] + 1,
    endLine: ends[0] + 1
  };
}

function findReviewFlags(text) {
  const checks = [
    ['possible_preface_or_introduction', /\b(preface|introduction|editor'?s note|translator'?s note)\b/i],
    ['possible_illustration_material', /\b(illustration|illustrations|frontispiece|plate|engraving)\b/i],
    ['possible_image_placeholder', /\[(?:illustration|image|picture|plate)[^\]]*\]/i],
    ['possible_editorial_credit_or_edition_note', /\b(edited by|edition|editor|illustrated by|illustrator)\b/i]
  ];
  return checks
    .filter(([, regex]) => regex.test(text))
    .map(([flag]) => flag);
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('Corpus manifest not found: ' + MANIFEST_PATH);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  if (!Array.isArray(manifest.sources) || manifest.sources.length === 0) {
    throw new Error('Manifest has no sources array.');
  }

  const results = [];
  const allCodePoints = new Set();

  for (const source of manifest.sources) {
    if (!source.raw_file || !source.id) {
      throw new Error('Every source must define id and raw_file.');
    }

    const rawPath = path.join(ROOT, source.raw_file);
    if (!fs.existsSync(rawPath)) {
      throw new Error(source.id + ': raw source file is missing: ' + source.raw_file);
    }

    const rawBuffer = fs.readFileSync(rawPath);
    let rawText;
    try {
      rawText = decoder.decode(rawBuffer);
    } catch {
      throw new Error(source.id + ': raw source is not valid UTF-8.');
    }

    const extracted = extractGutenbergBody(rawText, source.id);
    const candidateText = normalize(extracted.text).trim() + '\n';
    for (const character of candidateText) allCodePoints.add(character);

    const candidateBuffer = Buffer.from(candidateText, 'utf8');
    const result = {
      id: source.id,
      title: source.title,
      split: source.split,
      raw_file: source.raw_file,
      raw_bytes: rawBuffer.length,
      raw_sha256: sha256(rawBuffer),
      gutenberg_body_start_line: extracted.startLine + 1,
      gutenberg_body_end_line: extracted.endLine - 1,
      review_candidate_file: 'data/corpora/amelio-v0.1-en/review-candidates/' + source.id + '.txt',
      candidate_bytes: candidateBuffer.length,
      candidate_sha256: sha256(candidateBuffer),
      code_points: Array.from(candidateText).length,
      review_flags: findReviewFlags(candidateText),
      status: 'review_required_not_training_ready'
    };

    results.push(result);
    if (WRITE) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
      fs.writeFileSync(path.join(OUTPUT_DIR, source.id + '.txt'), candidateBuffer);
    }
  }

  const report = {
    schema_version: '1.0',
    corpus_id: manifest.corpus_id,
    generated_at: new Date().toISOString(),
    mode: WRITE ? 'write_review_candidates' : 'dry_run',
    normalization_profile: manifest.normalization_profile,
    warning: 'These files have only had the outer Gutenberg wrapper removed. They may still contain prefaces, introductions, editorial notes, illustration lists, or other non-literary material. Do not train on them.',
    vocabulary_code_point_count_across_candidates: allCodePoints.size,
    sources: results,
    training_ready: false
  };

  if (WRITE) {
    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'review-report.json'),
      JSON.stringify(report, null, 2) + '\n'
    );
  }

  console.log(JSON.stringify(report, null, 2));
  if (!WRITE) {
    console.log('\nDry run only. Re-run with --write to create review-candidates; raw files and manifest remain unchanged.');
  } else {
    console.log('\nReview candidates written. They are NOT approved training data. Review every flagged and unflagged document before final cleaning.');
  }
}

try {
  main();
} catch (error) {
  console.error('Corpus preparation failed: ' + error.message);
  process.exitCode = 1;
}
