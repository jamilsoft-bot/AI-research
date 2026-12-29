#!/usr/bin/env node
'use strict';

/**
 * Amelio v0.1 reviewed corpus cleaner.
 * Produces separate cleaned candidates from review-candidates; never changes
 * raw sources, review candidates, or manifest. Human review remains required.
 *
 * Usage:
 *   node scripts/clean-corpus-v0.1.js
 *   node scripts/clean-corpus-v0.1.js --write
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const INPUT = path.join(ROOT, 'data/corpora/amelio-v0.1-en/review-candidates');
const OUTPUT = path.join(ROOT, 'data/corpora/amelio-v0.1-en/cleaned');
const WRITE = process.argv.includes('--write');

function read(id) {
  const file = path.join(INPUT, id + '.txt');
  if (!fs.existsSync(file)) throw new Error('Missing review candidate: ' + file);
  return fs.readFileSync(file, 'utf8').replace(/^\\uFEFF/, '').replace(/\\r\\n?/g, '\\n').normalize('NFC').split('\\n');
}
function trimOuter(lines) {
  while (lines.length && lines[0].trim() === '') lines.shift();
  while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();
  return lines.join('\\n') + '\\n';
}
function requireIndex(lines, predicate, label) {
  const found = [];
  lines.forEach((line, i) => { if (predicate(line, i)) found.push(i); });
  if (found.length !== 1) throw new Error(label + ': expected one anchor, found ' + found.length);
  return found[0];
}
function stripIllustrations(lines) {
  const output = [];
  let inside = false;
  let removed = 0;
  for (const line of lines) {
    const value = line.trim();
    if (!inside && /^\\[Illustration\\b/i.test(value)) {
      removed++;
      if (!value.endsWith(']')) inside = true;
      continue;
    }
    if (inside) {
      if (value.endsWith(']')) inside = false;
      continue;
    }
    if (/^Copyright 1894 by George Allen\\.?$/i.test(value)) continue;
    if (/^CHISWICK PRESS:--CHARLES WHITTINGHAM AND CO\\./i.test(value)) continue;
    if (/^TOOKS COURT, CHANCERY LANE, LONDON\\./i.test(value)) continue;
    output.push(line);
  }
  if (inside) throw new Error('Unclosed illustration block');
  return { lines: output, removed };
}
function cleanPride() {
  const lines = read('pg1342');
  const start = requireIndex(lines, x => x.trim() === 'It is a truth universally acknowledged, that a single man in possession', 'Pride and Prejudice story start');
  const body = stripIllustrations(lines.slice(start));
  return { text: trimOuter(['PRIDE AND PREJUDICE', '', 'Jane Austen', '', 'Chapter I', '', ...body.lines]), illustration_blocks_removed: body.removed };
}
function cleanTale() {
  const lines = read('pg98');
  const start = requireIndex(lines, (x, i) => i > 50 && x.trim() === 'Book the First--Recalled to Life', 'A Tale of Two Cities story start');
  return { text: trimOuter([...lines.slice(0, 5), '', ...lines.slice(start)]) };
}
function cleanTom() {
  const lines = read('pg74');
  const start = requireIndex(lines, x => x.trim() === 'PREFACE', 'Tom Sawyer author preface');
  return { text: trimOuter([...lines.slice(0, 6), '', ...lines.slice(start)]) };
}
function cleanOz() {
  const lines = read('pg55');
  const start = requireIndex(lines, (x, i) => i > 35 && x.trim() === 'Introduction', 'Wizard of Oz author introduction');
  return { text: trimOuter([...lines.slice(5, 13), '', ...lines.slice(start)]) };
}
function cleanAlice() {
  const lines = read('pg11');
  const start = requireIndex(lines, (x, i) => i > 25 && x.trim() === 'CHAPTER I.', 'Alice story start');
  const output = [];
  let inside = false;
  let removed = 0;
  for (const line of lines.slice(start)) {
    if (!inside && /^\\[later editions continued as follows/i.test(line.trim())) {
      inside = true;
      removed++;
      continue;
    }
    if (inside) {
      if (line.trim().endsWith(']')) inside = false;
      continue;
    }
    output.push(line);
  }
  if (inside || removed !== 2) throw new Error('Alice: expected exactly two closed later-edition insertions');
  return { text: trimOuter([...lines.slice(5, 8), '', ...output]), later_edition_insertions_removed: removed };
}
function cleanGarden() {
  const lines = read('pg113');
  const start = requireIndex(lines, (x, i) => i > 35 && x.trim() === 'CHAPTER I.', 'Secret Garden story start');
  return { text: trimOuter([...lines.slice(0, 3), '', ...lines.slice(start)]) };
}
function main() {
  const cleaned = {
    pg1342: cleanPride(),
    pg98: cleanTale(),
    pg74: cleanTom(),
    pg55: cleanOz(),
    pg11: cleanAlice(),
    pg113: cleanGarden()
  };
  const results = [];
  for (const [id, item] of Object.entries(cleaned)) {
    const buffer = Buffer.from(item.text, 'utf8');
    if (!item.text.endsWith('\\n')) throw new Error(id + ': missing final LF');
    if (item.text.includes('[Illustration') || item.text.includes('[later editions continued')) throw new Error(id + ': known editorial marker remains');
    results.push({
      id,
      file: 'data/corpora/amelio-v0.1-en/cleaned/' + id + '.txt',
      bytes: buffer.length,
      sha256: crypto.createHash('sha256').update(buffer).digest('hex'),
      code_points: Array.from(item.text).length,
      line_count: item.text.split('\\n').length - 1,
      ...(item.illustration_blocks_removed === undefined ? {} : { illustration_blocks_removed: item.illustration_blocks_removed }),
      ...(item.later_edition_insertions_removed === undefined ? {} : { later_edition_insertions_removed: item.later_edition_insertions_removed }),
      status: 'cleaned_candidate_pending_human_final_review'
    });
    if (WRITE) {
      fs.mkdirSync(OUTPUT, { recursive: true });
      fs.writeFileSync(path.join(OUTPUT, id + '.txt'), buffer);
    }
  }
  const report = {
    schema_version: '1.0',
    corpus_id: 'amelio-v0.1-en',
    generated_at: new Date().toISOString(),
    mode: WRITE ? 'write' : 'dry_run',
    policy: 'Retain original-author literary material, including author-written prefaces and introductions. Remove third-party editorial matter, contents pages, illustration placeholders/descriptions, edition labels, and unrelated publisher material.',
    results,
    training_ready: false,
    warning: 'These outputs are cleaned review candidates. Human final review and rights/edition clearance remain required before training.'
  };
  if (WRITE) fs.writeFileSync(path.join(OUTPUT, 'review-report.json'), JSON.stringify(report, null, 2) + '\\n');
  console.log(JSON.stringify(report, null, 2));
  if (!WRITE) console.log('Dry run only. Add --write to write cleaned candidates.');
}
try { main(); } catch (error) { console.error('Corpus cleaning failed: ' + error.message); process.exitCode = 1; }
