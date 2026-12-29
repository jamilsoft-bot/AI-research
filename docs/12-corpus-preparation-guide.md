# Preparing Amelio v0.1 corpus review candidates

The raw Project Gutenberg files are the untouched originals. This script creates a separate **review-candidates** directory; it does not overwrite raw files or claim to produce training-ready text.

## Requirements

- Node.js 18 or later
- No npm packages or external dependencies

## Run a dry check

From the repository root:

```bash
node scripts/prepare-corpus-v0.1.js
```

This checks all six sources, verifies UTF-8 decoding and the Gutenberg START/END marker pair, and prints byte counts, SHA-256 hashes, code-point counts, and editorial-material warning flags. It does not write files.

## Write review candidates

```bash
node scripts/prepare-corpus-v0.1.js --write
```

The script creates:

```text
data/corpora/amelio-v0.1-en/review-candidates/
  pg1342.txt
  pg98.txt
  pg74.txt
  pg55.txt
  pg11.txt
  pg113.txt
  review-report.json
```

Each candidate contains the text between the Gutenberg wrapper markers, with the approved basic normalization applied: remove a leading BOM, convert CRLF/CR to LF, and normalize Unicode to NFC. Leading/trailing whitespace around the extracted body is trimmed.

## Important review rule

Removing Gutenberg's outer wrapper is not enough. A candidate may still contain prefaces, introductions, editorial notes, illustration lists, image placeholders, or edition-specific material. The report marks common warning patterns, but absence of a warning does **not** prove that a document is clean.

Review each candidate against its source and decide exact literary-work boundaries. Keep the raw source unchanged. Only after a human review should final files be created in a separate `cleaned/` directory and the manifest updated with verified hashes and measurements.

The script deliberately does not:
- remove editorial sections automatically;
- alter the manifest;
- calculate the final training vocabulary;
- mark any source as training-ready;
- start model training.

## Expected next milestone

Review the six candidates, record approved inclusions/exclusions, then implement the final cleaning rules and integrity checks. Training remains blocked until that review is complete.
