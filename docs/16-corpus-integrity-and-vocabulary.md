# Amelio v0.1 — Corpus Integrity and Vocabulary Check

## Purpose

After human content review and the Nigeria-first preliminary rights screen, this check verifies the exact cleaned files against the SHA-256 hashes and measurements recorded in the manifest. It also constructs the deterministic character vocabulary for the Bigram baseline.

## Requirements

- Node.js 18 or later
- No npm packages or external dependencies

## Run

From the repository root:

```bash
node scripts/verify-corpus-v0.1.js
```

The dry run verifies:

- all six approved cleaned files exist and decode as valid UTF-8;
- each SHA-256, byte count, Unicode code-point count, and line count matches the manifest;
- no leading BOM or CR line endings remain;
- every file is NFC-normalized and ends with LF;
- known illustration/later-edition markers are absent;
- the source-level train/validation/test split is unchanged;
- all six files have human content-review approval recorded;
- the Nigeria-first preliminary rights-screening record exists.

It then builds a deterministic character vocabulary using **training documents only**. Unicode code points are sorted by ascending code point. Reserved token IDs are fixed:

- 0: `<BOS>`
- 1: `<EOS>`
- 2: `<UNK>`

Validation and test characters absent from the training vocabulary are counted as unknown and mapped to `<UNK>`; they never expand the vocabulary.

## Write outputs

```bash
node scripts/verify-corpus-v0.1.js --write
```

This writes:

- `data/corpora/amelio-v0.1-en/cleaned/vocabulary.json`
- `data/corpora/amelio-v0.1-en/cleaned/integrity-report.json`

The script does not modify source text or the manifest and does not start training. Review the resulting vocabulary size and validation/test unknown rates before deciding whether the corpus is suitable for the v0.1 baseline.

## Training gate

The script intentionally keeps `training_ready` false. Human approval and a preliminary rights screen are recorded, but the final decision to train remains separate. Do not start training until the integrity report has been reviewed and the corpus manifest has been deliberately updated to reflect the approved state.
