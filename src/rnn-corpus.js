'use strict';

function buildSequences(documents, vocabularySize, sequenceLength = 64) {
  if (!Number.isInteger(vocabularySize) || vocabularySize < 4) {
    throw new Error('vocabularySize must be an integer of at least 4.');
  }
  if (!Number.isInteger(sequenceLength) || sequenceLength < 1) {
    throw new Error('sequenceLength must be a positive integer.');
  }
  if (!Array.isArray(documents) || documents.length === 0) {
    throw new Error('At least one document is required.');
  }

  const padId = vocabularySize;
  const sequences = [];

  for (const document of documents) {
    if (!document || !Array.isArray(document.tokenIds) || document.tokenIds.length < 2) {
      throw new Error('Each document must contain at least two token IDs.');
    }
    const ids = document.tokenIds;
    for (const id of ids) {
      if (!Number.isInteger(id) || id < 0 || id >= vocabularySize) {
        throw new Error('Document contains a token outside the vocabulary.');
      }
    }

    let chunkIndex = 0;
    for (let start = 0; start < ids.length - 1; start += sequenceLength) {
      const validLength = Math.min(sequenceLength, ids.length - 1 - start);
      const inputs = new Int32Array(sequenceLength);
      const targets = new Int32Array(sequenceLength);
      inputs.fill(padId);
      targets.fill(padId);

      for (let offset = 0; offset < validLength; offset++) {
        inputs[offset] = ids[start + offset];
        targets[offset] = ids[start + offset + 1];
      }

      sequences.push({
        documentId: document.id,
        chunkIndex,
        inputs,
        targets,
        validLength
      });
      chunkIndex++;
    }
  }

  return sequences;
}

function countValidTokens(sequences) {
  return sequences.reduce((sum, sequence) => sum + sequence.validLength, 0);
}

module.exports = { buildSequences, countValidTokens };
