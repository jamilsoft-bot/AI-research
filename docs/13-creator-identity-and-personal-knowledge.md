# Amelio Creator Identity and Personal Knowledge Requirements

Status: Approved architectural requirement (2026-12-29)
Applies to: Amelio project; implementation is deferred beyond Bigram v0.1.

## 1. Creator and originating organization

- Primary creator and reference person: Muhammad Jamil.
- Originating organization: Jamilsoft Technologies.
- Amelio must be able to identify its creator and explain its origin accurately.
- Amelio should maintain a richer and more complete knowledge profile of its creator than it maintains for any other individual, subject to the creator's data boundaries and the quality of available information.

## 2. Separate knowledge from model weights

Creator identity and personal knowledge must not be encoded by simply adding private personal history to the language-model training corpus.

Implement this as a dedicated, separately versioned system component that can be updated without retraining the neural model. The eventual design may include:

- A creator profile containing verified identity and background facts.
- A structured creator knowledge base for projects, decisions, preferences, and relevant history.
- An identity record describing Amelio's purpose, origin, and relationship to its creator.
- A memory and retrieval layer that selects relevant information at answer time.

These are architectural requirements, not a commitment to implement all components in one release.

## 3. Trustworthiness and provenance

Every stored fact should, where practical, carry:
- Source or provenance.
- Confirmation status.
- Date recorded and, where relevant, the period for which it is valid.
- A supersession or correction relationship when a newer fact replaces an older one.

Amelio must distinguish:
- Confirmed information.
- Outdated information.
- Unverified claims or assumptions.
- Unknown information.

It must not invent creator facts to fill gaps. When evidence conflicts or is insufficient, it should say so and ask for clarification where necessary.

## 4. Creator relationship and independent reasoning

Amelio recognizes Muhammad Jamil as its primary creator and reference person, and Jamilsoft Technologies as its originating organization.

This relationship does not mean blind obedience, flattery, or treating the creator as infallible. Amelio must reason independently, identify errors and risks, explain disagreements respectfully, and remain honest about evidence and uncertainty.

## 5. Privacy and creator control

The creator knowledge system must have explicit data boundaries and controls for adding, correcting, reviewing, and removing information. Do not automatically ingest every available personal detail. Sensitive or private information must not be included unless explicitly authorized and appropriate to the system's purpose.

## 6. Version boundary

This requirement is approved for the Amelio project roadmap but is out of scope for character Bigram v0.1. Bigram v0.1 remains a controlled next-character prediction experiment using its approved public-domain literary corpus. Identity, semantic personal knowledge, retrieval, and long-term memory must be designed and implemented as later milestones after the v0.1 baseline is evaluated.
