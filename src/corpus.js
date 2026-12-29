'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const CORPUS_DIR = path.join(ROOT, 'data/corpora/amelio-v0.1-en');
const CLEANED_DIR = path.join(CORPUS_DIR, 'cleaned');

function loadVocabulary() {
  const vocabulary = JSON.parse(fs.readFileSync(path.join(CLEANED_DIR, 'vocabulary.json'), 'utf8'));
  if (vocabulary.vocabulary_size !== vocabulary.tokens.length) {
    throw new Error('Vocabulary size does not match token list.');
  }
  if (vocabulary.reserved_tokens.BOS !== 0 || vocabulary.reserved_tokens.EOS !== 1 || vocabulary.reserved_tokens.UNK !== 2) {
    throw new Error('Unexpected reserved token IDs.');
  }
  return vocabulary;
}

function encodeDocument(text, vocabulary) {
  const ids = [vocabulary.reserved_tokens.BOS];
  const lookup = vocabulary.token_to_id;
  for (const character of Array.from(text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/^\uFEFF/, ''))) {
    ids.push(Object.prototype.hasOwnProperty.call(lookup, character) ? lookup[character] : vocabulary.reserved_tokens.UNK);
  }
  ids.push(vocabulary.reserved_tokens.EOS);
  return ids;
}

function loadSplit(split, vocabulary) {
  const manifest = JSON.parse(fs.readFileSync(path.join(CORPUS_DIR, 'manifest.json'), 'utf8'));
  const ids = manifest.split[split];
  if (!Array.isArray(ids) || ids.length === 0) throw new Error('No documents assigned to split: ' + split);
  const documents = [];
  for (const id of ids) {
    const source = manifest.sources.find(item => item.id === id);
    if (!source || source.split !== split) throw new Error('Manifest split mismatch for ' + id);
    const text = fs.readFileSync(path.join(ROOT, source.cleaned_file), 'utf8');
    documents.push({ id, tokenIds: encodeDocument(text, vocabulary) });
  }
  return documents;
}

function transitionsFromDocuments(documents) {
  const inputs = [];
  const targets = [];
  for (const document of documents) {
    const ids = document.tokenIds;
    for (let i = 0; i < ids.length - 1; i++) {
      inputs.push(ids[i]);
      targets.push(ids[i + 1]);
    }
  }
  return { inputs, targets, count: inputs.length };
}

module.exports = { ROOT, CORPUS_DIR, CLEANED_DIR, loadVocabulary, loadSplit, transitionsFromDocuments, encodeDocument };
