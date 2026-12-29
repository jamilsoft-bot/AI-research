# Amelio v0.1 — Worldwide Corpus Rights Screening

**Status:** Preliminary screening only — NOT worldwide legal clearance  
**Date:** 2026-12-29  
**Corpus:** `amelio-v0.1-en`  
**Decision:** The intended distribution scope is worldwide. Do not describe the corpus or model as legally cleared worldwide until jurisdiction-specific review is complete.

## 1. Scope and governing principle

Copyright is territorial. A work can be public domain in one country and protected in another. The Berne Convention establishes a general minimum term of life plus 50 years for many literary works, but national laws may provide longer terms and exceptions. WIPO identifies Mexico as a life-plus-100 jurisdiction; its guide also notes exceptions and special provisions. The United States has special duration rules for older published works. All six authors died by 1924, so the original works appear to have expired even under a 100-year term by 2025, but this does not establish clearance of all edition components or every national rule. Project Gutenberg is US-based and explicitly disclaims assurances about copyright status outside the United States.

Therefore, “worldwide” cannot be established merely by checking the author's death year or the Project Gutenberg catalogue. This document is a conservative project screening record, not legal advice.

## 2. Underlying literary works — preliminary screening

| Source | Author | First publication | Death year | Preliminary observation |
|---|---|---:|---:|---|
| pg1342 — Pride and Prejudice | Jane Austen | 1813 | 1817 | Original novel is an exceptionally old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |
| pg98 — A Tale of Two Cities | Charles Dickens | 1859 | 1870 | Original novel is an exceptionally old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |
| pg74 — The Adventures of Tom Sawyer | Mark Twain | 1876 | 1910 | Original novel is an old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |
| pg55 — The Wonderful Wizard of Oz | L. Frank Baum | 1900 | 1919 | Original novel is an old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |
| pg11 — Alice's Adventures in Wonderland | Lewis Carroll | 1865 | 1898 | Original novel is an exceptionally old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |
| pg113 — The Secret Garden | Frances Hodgson Burnett | 1911 | 1924 | Original novel is an old work; likely outside ordinary life-plus-50, life-plus-70 and life-plus-100 terms. |

These are preliminary observations about the original literary works, not determinations for every country. Exact publication history, national term-calculation rules, transitional provisions, restoration rules, unpublished material, and separately protected contributions still require checking.

## 3. Edition-specific material and provenance

The corpus cleaning policy retains original-author material where identified and removes third-party editorial matter, contents pages, illustration placeholders/descriptions, edition labels and unrelated publisher material. Human content review of all six cleaned outputs was approved by the user on 2026-12-29.

That content approval does not itself establish rights ownership. Before worldwide release, preserve evidence for each source edition and verify:

- Whether the digital transcription includes any separately protected editorial contribution, introduction, notes, annotations, translation, modernization, or arrangement.
- Whether any illustrations or illustration descriptions were included; the cleaned text should not reproduce protected images or third-party descriptive text.
- Whether the Project Gutenberg header/license/trademark material has been removed from the training text and is not represented as part of the literary work.
- Whether the exact source edition and its included contributions are permitted for the intended training, model distribution, and commercial use in each target jurisdiction.
- Whether any national rules on moral rights, attribution, database rights, related rights, or text-and-data mining affect the intended use.

Do not use the Project Gutenberg name, logo, or trademark to imply endorsement. Keep source attribution and provenance metadata in the project's records. The Project Gutenberg license and terms must be checked independently if any Project Gutenberg-branded material is redistributed.


## 3.1 Project Gutenberg edition metadata checked

The six catalogue pages were inspected on 2026-12-29. Each catalogue page labels the ebook “Public domain in the USA”; that is not a worldwide status determination.

| Source | Catalogue credits / edition notes |
|---|---|
| pg1342 | Chuck Greif and the Online Distributed Proofreading Team; produced from Internet Archive images. |
| pg98 | Judith Boss and David Widger. |
| pg74 | David Widger. |
| pg55 | No separate credits field was displayed in the catalogue metadata inspected. |
| pg11 | Arthur DiBianca and David Widger; catalogue summary identifies the original work as illustrated by John Tenniel. |
| pg113 | No separate credits field was displayed in the catalogue metadata inspected. |

The credited proofreaders/transcribers are provenance information, not a finding that they own copyright in the underlying novels or that their contributions are necessarily copyrightable. Conversely, the absence of a credits field is not proof that no third-party contribution exists. The cleaned corpus excludes illustration blocks/placeholders and third-party editorial material according to the recorded cleaning decisions; this still needs exact-edition and jurisdiction-specific rights review.

Catalogue pages:
- https://www.gutenberg.org/ebooks/1342
- https://www.gutenberg.org/ebooks/98
- https://www.gutenberg.org/ebooks/74
- https://www.gutenberg.org/ebooks/55
- https://www.gutenberg.org/ebooks/11
- https://www.gutenberg.org/ebooks/113

## 4. Release policy

Until a qualified rights review is complete:

1. The corpus may be used for internal engineering and evaluation only to the extent permitted by applicable law and source terms.
2. Do not claim “worldwide public domain,” “worldwide copyright cleared,” or “unrestricted commercial use.”
3. Do not publish or distribute the raw or cleaned corpus as a globally cleared dataset.
4. Do not release model weights as globally rights-cleared on the strength of this preliminary screening alone.
5. Record the jurisdictions actually reviewed and the date of review. If a country is not reviewed, mark it unknown rather than assuming clearance.
6. If a component is uncertain, remove it or replace the source with a verifiably cleared alternative before release.

## 5. Current project decision

- User's target scope: worldwide.
- Human content review: approved for all six cleaned files on 2026-12-29.
- Exact-edition rights screening: pending.
- Jurisdiction-by-jurisdiction review: pending.
- Corpus integrity verification: pending.
- Vocabulary construction: pending.
- `training_ready`: **false**.

## 6. Reference sources

- Project Gutenberg Terms of Use: https://www.gutenberg.org/policy/terms_of_use
- Project Gutenberg License: https://www.gutenberg.org/policy/license
- Project Gutenberg Permission How-to: https://www.gutenberg.org/policy/permission
- Berne Convention overview / minimum term information (UK government): https://www.gov.uk/government/publications/copyright-notice-duration-of-copyright-term/copyright-notice-duration-of-copyright-term
- US Copyright Office, duration FAQ: https://www.copyright.gov/help/faq/faq-duration.html
- US Copyright Office, 17 USC §302: https://www.copyright.gov/title17/92chap3.html
- WIPO, copyright duration guide: https://www.wipo.int/edocs/pubdocs/en/wipo-pub-918-23-en-creative-expression.pdf
- CISAC, duration of rights (notes Mexico's life-plus-100 term): https://www.cisac.org/services/education-program/authors-rights/duration-rights

**Important:** This document is an engineering provenance and risk-screening record. It is not a legal opinion and does not substitute for advice from qualified counsel in the countries where the corpus or model will be used or distributed.
