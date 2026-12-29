# Amelio v0.1 — Nigeria-First Corpus Rights Screening

**Review date:** 2026-12-29  
**Scope:** Initial development and use in Nigeria only  
**Corpus:** `amelio-v0.1-en`  
**Status:** Preliminary project screening recorded; not a legal opinion or blanket commercial clearance.

## Legal basis

Section 19(1)(a) of Nigeria's Copyright Act 2022 provides a copyright term for literary, musical and artistic works (other than photographs) of 70 years after the end of the year in which the author dies.

On the recorded author death years, the general term for each original literary work has expired by 2026:

| Source | Work | Author | Death year | General term expiry |
|---|---|---|---:|---:|
| pg1342 | Pride and Prejudice | Jane Austen | 1817 | 1887-12-31 |
| pg98 | A Tale of Two Cities | Charles Dickens | 1870 | 1940-12-31 |
| pg74 | The Adventures of Tom Sawyer | Mark Twain | 1910 | 1980-12-31 |
| pg55 | The Wonderful Wizard of Oz | L. Frank Baum | 1919 | 1989-12-31 |
| pg11 | Alice's Adventures in Wonderland | Lewis Carroll | 1898 | 1968-12-31 |
| pg113 | The Secret Garden | Frances Hodgson Burnett | 1924 | 1994-12-31 |

These dates concern the original authorial literary works only. They do not independently establish the status of every edition component, illustration, translation, annotation, editorial contribution, or other separately protected material.

## Edition-level observations

The raw Project Gutenberg headers and opening material were inspected for the six committed source files. The cleaned files were separately approved by the user on 2026-12-29.

| Source | Edition/source observations | Cleaning treatment relevant to rights |
|---|---|---|
| pg1342 | Project Gutenberg record identifies a source produced from Internet Archive images and names proofreaders. The scanned title material identifies George Saintsbury's preface and Hugh Thomson's illustrations. | Separate Saintsbury preface and illustration/publisher material were excluded. Jane Austen's novel was retained. |
| pg98 | Project Gutenberg credits Judith Boss and David Widger. | Contents removed; Dickens's novel retained from Book the First. |
| pg74 | Project Gutenberg credits David Widger. | Contents and illustration list removed; Mark Twain's author-written preface and novel retained. |
| pg55 | Project Gutenberg header has no separate proofreader credit in the inspected opening. The text includes Baum's dedication and author-written introduction dated Chicago, April 1900. | Contents and image placeholder removed; Baum's dedication, introduction and story retained. |
| pg11 | Project Gutenberg credits Arthur DiBianca and David Widger. Source labels itself the Millennium Fulcrum Edition 3.0. | Edition label, contents, image placeholder and two explicitly marked later-edition insertions removed; Carroll's text retained. |
| pg113 | Project Gutenberg header has no separate proofreader credit in the inspected opening. | Author bibliography and contents removed; Burnett's novel retained. |

Proofreader/transcriber credits are recorded as provenance, not treated as proof that the literary text is copyrighted or public domain. The source edition's exact textual basis and any separately protectable editorial contributions should be checked if the corpus is later used for commercial distribution or in a jurisdiction with different rules.

## Project Gutenberg conditions

Project Gutenberg states that non-US users must check the law of their own country. It also distinguishes public-domain source works from works distributed with permission and warns that permission given to Project Gutenberg does not automatically extend to downstream users.

The corpus pipeline removes the Project Gutenberg wrapper/license and references from the cleaned training text. This screening does not authorize use of the Project Gutenberg trademark or imply endorsement.

## Decision for this project

- **Underlying original works:** Preliminary Nigeria term screen passed for all six, based on the recorded authors and death years.
- **User content review:** Approved for all six cleaned files on 2026-12-29.
- **Third-party material:** Known separate preface, illustration material, edition label, contents, and unrelated front matter identified in the review process were excluded according to the cleaning policy.
- **Exact-edition legal opinion:** Not obtained.
- **Nigeria-first project status:** Suitable to proceed to technical corpus-integrity checks as a documented public-domain-candidate corpus, with the above limitations retained. Do not describe this as legal certification or guaranteed commercial clearance.
- **Worldwide use:** Not cleared. Perform a separate jurisdiction-by-jurisdiction review before international distribution or commercial deployment.
- **Training readiness:** Still false until deterministic corpus integrity checks and vocabulary measurements are completed.

## Sources

1. Nigerian Copyright Commission, Copyright Act 2022, section 19(1)(a): https://www.copyright.gov.ng/CopyrightAct/CopyrightAct2023FinalPublication1.pdf
2. Project Gutenberg, Terms of Use: https://www.gutenberg.org/policy/terms_of_use
3. Project Gutenberg, License: https://www.gutenberg.org/policy/license
4. Project Gutenberg, Permission How-to: https://www.gutenberg.org/policy/permission
5. Project Gutenberg, Copyright How-To: https://www.gutenberg.org/help/copyright

This document is an engineering project screening record, not legal advice. Obtain advice from a qualified Nigerian copyright practitioner before relying on it for a high-stakes commercial distribution decision.
