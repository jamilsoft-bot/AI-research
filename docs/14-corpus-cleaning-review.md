# Amelio v0.1 cleaned corpus review

## Decision

The corpus keeps material written by the original author as part of the work, including author-written prefaces and introductions. It excludes third-party editorial matter, contents pages, illustration descriptions/placeholders, edition labels, and unrelated publisher material.

## Current output

The six cleaned review candidates are in:

```text
data/corpora/amelio-v0.1-en/cleaned/
  pg1342.txt
  pg98.txt
  pg74.txt
  pg55.txt
  pg11.txt
  pg113.txt
  review-report.json
```

The raw source files and the earlier `review-candidates/` files remain unchanged.

## Reproduce and verify locally

Requirements: Node.js 18 or later; no npm packages.

Dry run:

```bash
node scripts/clean-corpus-v0.1.js
```

Write outputs and calculate SHA-256 hashes:

```bash
node scripts/clean-corpus-v0.1.js --write
```

The script reads only `review-candidates/`, writes only to `cleaned/`, and never changes the raw files or manifest. It emits UTF-8 byte counts, Unicode code-point counts, line counts, and SHA-256 hashes. Run it locally to verify that generated output hashes match the committed files.

## Per-book decisions

- **Pride and Prejudice (train):** exclude George Saintsbury's separate preface, contents and Hugh Thomson illustration material. Retain Jane Austen's novel.
- **A Tale of Two Cities (train):** remove contents and retain Dickens's novel beginning with Book the First.
- **The Adventures of Tom Sawyer (train):** remove contents and illustration list. Retain Mark Twain's author-written preface and novel.
- **The Wonderful Wizard of Oz (train):** remove contents and image placeholder. Retain Baum's dedication, author-written introduction and story.
- **Alice's Adventures in Wonderland (validation):** remove contents, the Millennium Fulcrum edition label, image placeholder, and two explicitly marked later-edition insertions. Retain Carroll's text.
- **The Secret Garden (test):** remove the author bibliography and contents. Retain Burnett's novel.

## First-pass measurements

| Source | UTF-8 bytes | Unicode code points |
|---|---:|---:|
| pg1342 | 696,770 | 688,246 |
| pg98 | 769,756 | 755,860 |
| pg74 | 399,660 | 387,027 |
| pg55 | 211,689 | 206,805 |
| pg11 | 150,010 | 143,523 |
| pg113 | 445,088 | 427,719 |
| **Total** | **2,672,973** | **2,609,180** |

These are generated-output measurements. SHA-256 values must be generated and independently checked by running the local script.

## What is not approved yet

This pass is not a substitute for final human review. Before training:

1. Inspect all six complete cleaned files for accidental omissions, remaining editorial material, and boundary mistakes.
2. Confirm the exact digital-edition components and rights status for the intended use and territory.
3. Run the cleaner locally and compare SHA-256 hashes against the committed files.
4. Freeze the manifest with verified hashes and final measurements.
5. Build the character vocabulary from the training split only, then measure validation/test unknown-character rates.

No training has been started. The manifest deliberately keeps `training_ready: false`.
