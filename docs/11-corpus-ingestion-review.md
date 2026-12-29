# Amelio v0.1 Corpus Ingestion Review

**Review date:** 2026-12-29  
**Repository branch:** `main`  
**Status:** Raw sources committed; edition screening and cleaning pending.

## Ingestion result

All six raw Project Gutenberg text files listed in the v0.1 corpus manifest are present in `data/corpora/amelio-v0.1-en/`. The files were fetched from the repository and their contents inspected. The combined repository-reported raw file size is **2,841,673 bytes**.

| Source ID | Work | Split | Raw bytes |
|---|---|---:|---:|
| pg1342 | Pride and Prejudice | Train | 757,562 |
| pg98 | A Tale of Two Cities | Train | 790,914 |
| pg74 | The Adventures of Tom Sawyer | Train | 425,085 |
| pg55 | The Wonderful Wizard of Oz | Train | 232,099 |
| pg11 | Alice's Adventures in Wonderland | Validation | 170,549 |
| pg113 | The Secret Garden | Test | 465,464 |
| **Total** | **6 works** | | **2,841,673** |

The raw files are preserved unchanged. The sizes above are GitHub repository file sizes. The recorded Git blob identifiers are repository object identifiers, **not SHA-256 checksums**. SHA-256 values remain pending local byte-level verification.

## Initial content findings

All six files contain Project Gutenberg wrapper material before and after the literary text. The wrapper must not be included in model training.

- **pg1342 — Pride and Prejudice:** the edition identifies a separate preface by George Saintsbury and illustrations by Hugh Thomson. Exclude the separate preface and illustration-related material; isolate Jane Austen's literary text.
- **pg98 — A Tale of Two Cities:** the source has the Gutenberg wrapper and a contents section. Inspect the full body boundaries and edition-specific material before extraction.
- **pg74 — The Adventures of Tom Sawyer:** the source includes a preface attributed to Mark Twain and an illustration list. Screen the preface as author-authored material; exclude the illustration list and image placeholders.
- **pg55 — The Wonderful Wizard of Oz:** illustration placeholders are present. The introduction appears in the book structure, but its authorship must be confirmed before deciding whether to retain it.
- **pg11 — Alice's Adventures in Wonderland:** the source identifies itself as the “Millennium Fulcrum Edition 3.0.” Screen edition-specific editorial contributions and illustration placeholders separately from Lewis Carroll's underlying text.
- **pg113 — The Secret Garden:** the Gutenberg wrapper is present. Inspect the full body boundaries and edition-specific material before extraction.

These are initial screening findings, not a final legal determination or a completed editorial review.

## Required next steps

1. Preserve each raw source file unchanged.
2. Review the beginning and end matter of each edition and identify the exact literary-work boundaries.
3. Exclude Gutenberg headers/footers, license and catalog text, image placeholders, illustration captions/lists, and separately protected editorial contributions.
4. Preserve original author-authored literary text and author-authored prefaces where they are part of the selected work and appropriate for the corpus.
5. Write cleaned documents separately; do not overwrite raw files.
6. Apply the approved `amelio-char-v1` normalization profile.
7. Compute SHA-256 hashes from the actual file bytes for both raw and cleaned documents.
8. Record transformations, cleaned byte sizes, vocabulary size, and final source-to-split mapping in the manifest.
9. Freeze the corpus only after the cleaning review and integrity checks pass.

## Training gate

**Do not begin v0.1 training yet.** The raw sources are present, but the cleaned documents, verified SHA-256 hashes, and final corpus measurements do not yet exist. The approved four-train / one-validation / one-test whole-book split remains unchanged pending final review.
