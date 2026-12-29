# Amelio v0.1 — Corpus Integrity and Vocabulary Verification

## Purpose

Verify all six approved cleaned files against the manifest and build the deterministic character vocabulary for the Bigram baseline. Vocabulary construction uses training documents only; validation and test documents are used only to calculate unknown-character rates.

This is a read-only dry run unless `--write` is supplied. It does not train a model and does not change source text or the manifest.

## Run a dry run

From the repository root, using Node.js 18 or later:

```bash
node scripts/verify-corpus-v0.1.js
```

The script checks:
- all six expected source records and their split assignments;
- human content-review approval;
- worldwide rights-scope metadata is present and remains explicitly preliminary;
- each cleaned file's SHA-256, byte count, Unicode code-point count, and line count;
- UTF-8 validity, NFC normalization, LF-only line endings, no leading BOM, and final LF;
- known illustration/later-edition markers are absent.

It then constructs a deterministic vocabulary from the four training documents only:
- reserved IDs: BOS=0, EOS=1, UNK=2;
- observed Unicode code points sorted by ascending code point;
- validation/test characters not present in training are counted as unknown and do not expand the vocabulary.

## Write the generated artifacts

After reviewing the dry-run output:

```bash
node scripts/verify-corpus-v0.1.js --write
```

This writes:
- `data/corpora/amelio-v0.1-en/cleaned/vocabulary.json`
- `data/corpora/amelio-v0.1-en/cleaned/integrity-report.json`

The script never sets `training_ready` to true. A passing integrity check and a computed vocabulary do not constitute worldwide rights clearance or authorization to train/distribute. The user must review the report and vocabulary metrics before the next milestone.
