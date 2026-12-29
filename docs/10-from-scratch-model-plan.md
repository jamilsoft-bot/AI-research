# Amelio Model — From-Scratch Development Plan

**Status:** Planning baseline  
**Decision date:** 2026-12-29  
**Owner:** Jamilsoft Technologies  
**Primary implementation:** JavaScript with TensorFlow.js in Node.js  
**Training approach:** Hybrid — local development and testing, Google Colab for compute-heavy experiments  
**Deployment constraint:** Minimum-resource shared hosting; initial engineering benchmark is 512 MB RAM and 1 CPU core.

## 1. Purpose and scope

Amelio Model will be developed incrementally from randomly initialized model parameters. The initial model will not be a fine-tune, fork, or derivative checkpoint of Qwen or another pretrained language model.

The objective is to learn, implement, train, evaluate, and progressively improve an Amelio-owned language model. This is the model-development workstream; the wider Amelio assistant product may later combine the model with retrieval, tools, memory, and application services.

## 2. Confirmed decisions

| Area | Decision |
|---|---|
| Model origin | Train Amelio's model from scratch; no pretrained checkpoint as the starting weights |
| Implementation language | JavaScript |
| ML framework | TensorFlow.js |
| Primary runtime | Node.js |
| Architecture strategy | Hybrid progression: begin with a small, understandable language model, then develop an Amelio Transformer |
| Development workflow | Local development/testing plus Google Colab for compute-heavy training |
| Deployment target | Shared hosting at the minimum practical resource level |
| Initial resource benchmark | 512 MB RAM, 1 CPU core, CPU-only |
| Training on shared hosting | Not required; training is performed in development environments |
| Shared-hosting responsibility | Lightweight inference, subject to actual host capabilities |
| Version policy | One version at a time; each version has defined objectives, tests, evaluation, and a release record |

## 3. Training and development environments

### Local machine
- Maintain the source code and project structure.
- Develop and debug TensorFlow.js Node.js components.
- Run small tests and lightweight experiments within available resources.
- Reproduce inference and validate exported model artifacts.

### Google Colab
- Use for compute-heavy training and experiments when its available runtime is suitable.
- Set up Node.js and the required TensorFlow.js environment for the experiment rather than silently switching the model implementation to Python.
- Record runtime type, CPU/GPU, memory, Node.js version, package versions, training configuration, and session limitations.
- Keep notebooks/scripts and data preparation reproducible.

Local and Colab are complementary. The choice of environment for an individual run depends on measured resource availability and compatibility.

## 4. Hosting-first engineering constraints

The initial deployment benchmark is 512 MB RAM and one CPU core, without a GPU. This is an engineering target for experiments, not a claim that every shared-hosting provider can run TensorFlow.js Node bindings.

Before selecting the final inference packaging, verify:
- Whether the host supports Node.js applications and persistent processes.
- Whether native TensorFlow.js Node bindings can be installed and loaded on the host's operating system and runtime.
- Available memory, CPU limits, process limits, execution timeouts, storage, and application restart behaviour.
- Whether a pure JavaScript TensorFlow.js backend or another compatible inference packaging is needed.

The model must be kept small enough to make this target worth testing. Measure peak resident memory, model artifact size, cold-start time, inference latency, and concurrent-request behaviour. Do not claim compatibility until tested on a representative host.

Training is not a shared-hosting requirement. Model artifacts are produced in development/training environments and deployed for inference.

## 5. Version-by-version model progression

The following is a planning sequence. Detailed architecture and acceptance criteria for a version must be agreed before that version is implemented.

| Version | Planned focus |
|---|---|
| 0.1 | Minimal trainable neural language-model foundation and reproducible training/inference loop |
| 0.2 | Text representation and tokenization |
| 0.3 | Embedding representations |
| 0.4 | Sequence learning |
| 0.5 | Context handling |
| 0.6 | Attention mechanism |
| 0.7 | Amelio's own small Transformer architecture |
| 0.8 | Language-generation quality and training improvements |
| 0.9 | Basic conversational behaviour and evaluation |
| 1.0 | First stable, documented Amelio Model release |

This roadmap does not promise that each capability will be achieved merely by reaching a version number. Each release requires evidence and may be revised based on experiments.

## 6. Required release gates

Every version follows the same controlled cycle:

1. Agree on the version objective and scope.
2. Write its technical design and acceptance criteria.
3. Implement only the approved scope.
4. Train using recorded data and configuration.
5. Evaluate on held-out examples.
6. Test correctness, reproducibility, and regression.
7. Measure model size, memory, and inference latency.
8. Test deployment compatibility against the shared-hosting benchmark where applicable.
9. Document limitations and results.
10. Freeze the version before planning the next one.

A successful script run is not proof of language quality. Record failures and regressions as well as improvements.

## 7. Experiment records

Each experiment should record:
- Amelio version and source commit.
- Model architecture and parameter count.
- Dataset source, license/permission, version, and split sizes.
- Tokenizer/text representation version.
- Node.js and TensorFlow.js versions.
- Operating environment and available hardware.
- Training configuration, seed, duration, and logs.
- Evaluation prompts/data and measured results.
- Model artifact size and hash.
- Peak memory and inference latency where measured.
- Known limitations and next decision.

Do not publish private data, secrets, or unlicensed datasets/checkpoints.

## 8. Scope boundaries

- The model's learned parameters and architecture are Amelio-owned work developed from scratch.
- Retrieval, user memory, tool execution, permissions, and business workflows are separate system capabilities; they are not assumed to emerge from model training.
- The Personal and Business assistant profiles may later use the same model with separate application-level context, data, tools, and permissions.
- No external AI API is required for Amelio Model's core training or inference.
- Optional external model comparisons may be used for evaluation only if separately approved; they do not become Amelio's model foundation.

## 9. Open decisions

The following remain open until explicitly agreed:
- Initial training corpus, licensing, and data preparation.
- Sequence length and context strategy.
- Evaluation dataset and minimum acceptance thresholds.
- Exact Node.js and TensorFlow.js versions.
- Target shared-hosting provider and its actual limits.
- Whether shared-hosting inference will use the native Node binding or a compatible alternative packaging.

## 10. Supersession note

This document records the latest model-development decision. It supersedes earlier repository statements that selected `Qwen/Qwen3.5-0.8B` as Amelio's initial model weights or proposed supervised fine-tuning of that checkpoint. The current direction is a model trained from scratch, implemented in JavaScript with TensorFlow.js in Node.js, progressing from a small architecture toward an Amelio Transformer.


## 11. Initial architecture progression — CONFIRMED 2026-12-29

The approved learning and implementation progression is:

1. **Bigram language model:** establish the smallest useful next-token prediction baseline and a complete training/evaluation/inference pipeline.
2. **Simple RNN:** introduce recurrent hidden-state sequence learning.
3. **LSTM:** introduce gated memory for longer sequential dependencies.
4. **Amelio Transformer:** progressively implement attention and Transformer components, then assemble and evaluate Amelio's own small Transformer.

This is an architectural learning progression, not a commitment to keep every earlier architecture in the final product. Each stage must be implemented and evaluated before moving forward. Keep the scope of each version small and explicit. The bigram stage will require a defined initial text representation/tokenization approach; that detail remains an open design decision for the version 0.1 specification.

The exact mapping of later architecture stages to release numbers will be set when each version is planned. Do not skip directly to the Transformer.


## 12. Version 0.1 text representation — CONFIRMED 2026-12-29

**Decision: Character-level input/output for the first Bigram baseline.**

The first Bigram model will predict the next character rather than words or subword tokens.

Rationale:
- Keeps the vocabulary small and straightforward to inspect.
- Avoids introducing a separate tokenizer or vocabulary-training pipeline before the first baseline works.
- Makes the initial data pipeline and next-character prediction objective easier to implement and debug.
- Provides a clean baseline against which later token-based approaches can be evaluated.

Trade-off: character-level generation usually requires more prediction steps to produce a word or sentence and does not directly represent word/subword meaning. This is acceptable for the first educational and engineering baseline, not a permanent restriction on Amelio.

For version 0.1, define a deterministic character vocabulary from the approved training corpus, include an explicit unknown-character policy, and record the vocabulary with the model artifacts. Revisit subword/token-based representation in a later version only after the Bigram baseline has been evaluated.


## 13. Version 0.1 training corpus — RECOMMENDED BASELINE 2026-12-29

**Selected starting direction: a small, curated English-language corpus made from public-domain texts whose reuse status is checked before inclusion.**

For the first Bigram experiment:
- Start with approximately 1–5 MB of cleaned plain-text material; treat this as an initial experiment range, not a fixed requirement.
- Prefer several short, varied documents over one very large document.
- Keep source title, author, source location, rights/reuse assessment, retrieval date, and cleaning steps in a corpus manifest.
- Exclude personal data, private conversations, scraped user content, and material with unclear reuse rights.
- Normalize text consistently while preserving ordinary punctuation, spaces, and sentence boundaries where practical.
- Split evaluation material by whole source document, not by randomly splitting adjacent characters from the same document, to reduce train/test leakage.
- Keep a small fixed validation/test set and do not train on it.

**Why this is the recommended first corpus:** it is small enough for reproducible experiments, avoids dependence on private data, and gives the character-level Bigram model enough varied text to demonstrate next-character learning. This is a learning baseline, not a claim that the corpus is sufficient for a capable general-purpose assistant.

The first experiment will be English-only to constrain scope. Nigerian English and additional languages can be assessed in later corpus versions after the baseline pipeline works. This does not establish English as Amelio's only supported language.

The exact texts and their rights status must be reviewed and recorded in the corpus manifest before they are added to the repository or training run.


## 14. Multi-platform model and inference architecture — PROPOSED 2026-12-29

Amelio should be designed so that its trained model is not permanently coupled to one application language, runtime, or deployment platform.

Separate the system into three layers:

1. **Model layer:** architecture, vocabulary/tokenizer, configuration, learned parameters, and a documented portable artifact format.
2. **Inference/runtime layer:** loads model artifacts and performs the forward pass and generation. Multiple implementations may target different environments, provided they pass the same correctness tests.
3. **Application layer:** web, desktop, and mobile interfaces; accounts, permissions, conversation storage, synchronization, and other product services.

### Intended application targets

| Target | Candidate application approach | Inference location |
|---|---|---|
| Online web | PHP application on shared hosting initially | Server-side PHP implementation if feasible, or a separately hosted inference service |
| Desktop | JavaScript desktop application (Electron is a candidate) | Local device runtime; online inference may also be available |
| Mobile | JavaScript-based mobile application (Capacitor is a candidate) | Local device runtime where supported, with online inference as an option |

These are architectural candidates, not final framework commitments. Browser, desktop, and mobile runtimes must be tested for model-format compatibility, memory use, speed, device support, and offline behaviour.

### Cross-runtime compatibility

- Keep model parameters and metadata in a documented, versioned format that can be read by more than one runtime.
- Define a reference inference specification: input encoding, vocabulary/tokenizer version, special/unknown-character handling, tensor shapes, numerical precision, sampling/generation rules, and output decoding.
- Create shared test vectors and expected outputs so PHP, JavaScript, and any future runtime can be checked against the same model.
- Keep training code separate from inference implementations. Training in JavaScript does not require inference to run in JavaScript.
- A runtime must not be considered compatible merely because it can read the model file; it must reproduce the intended calculations within documented numerical tolerances.

### Offline and online operation

Desktop and mobile applications may download approved model artifacts and run inference locally, subject to device capacity. Online services can provide inference when local execution is unavailable, unsuitable, or disabled. Conversation synchronization is a separate application feature and requires explicit decisions about privacy, authentication, conflict handling, and data retention.

PHP is a candidate for early server-side inference because the initial Bigram model is mathematically simple and the existing shared-hosting environment supports PHP. This is not yet a final commitment: implement a small proof of concept and measure correctness, latency, memory, and request limits before selecting PHP as the production runtime. More complex RNN, LSTM, and Transformer inference must be evaluated independently rather than assumed to fit PHP.

### Interchangeable inference engines

The architecture should permit multiple inference engines for the same model artifact. The initial candidate is a PHP reference implementation for the Bigram baseline, with JavaScript runtimes considered for desktop/mobile and future server deployment. Other runtimes may be added only when justified by compatibility or performance measurements.

A future runtime change should not require retraining if the model architecture, weights, vocabulary, and generation semantics remain unchanged and the new runtime correctly implements them.


## 15. Amelio Gateway — external provider orchestration (PROPOSED DESIGN, 2026-12-29)

The Amelio applications must use one Amelio-controlled backend interface for external AI providers. Web, desktop, and mobile clients must not contain provider API secrets or call provider APIs directly. The backend Orchestrator decides whether a request should use an internal Amelio model, an approved external provider, or a queued response.

### 15.1 Logical request path

```text
Web / Desktop / Mobile
          |
   Amelio Backend API
          |
     Orchestrator
       /       \
Internal       Amelio Gateway
Amelio Model       |
              Quota Manager
              Scheduler / Queue
              Provider Adapters
               /   |   |   \
           Gemini Groq OpenRouter Cloudflare
```

The gateway is a logical service boundary initially; it does not require a separate server or microservice. It is distinct from Amelio Model training and inference.

### 15.2 Initial provider adapter scope

The planned provider integrations are Gemini, Groq, OpenRouter, and Cloudflare. Each adapter must own provider-specific request/response mapping, model identifiers, authentication, error classification, quota metadata, and reset information. Provider availability, model access, pricing, and quota rules must be verified at implementation time and must not be hard-coded as permanent assumptions.

### 15.3 Quota and scheduling requirements

Track quota independently for the actual provider quota bucket, normally including provider/project/account, model, and applicable API/service dimensions. Track these dimensions when exposed or documented by the provider:

- Requests per minute (RPM) and requests per day (RPD).
- Input/output or total tokens per minute/day (TPM/TPD).
- Concurrent request limits.
- Billing usage, spend, and configured cost ceilings.
- Rate-limit response headers, retry-after values, and quota reset timestamps.

Do not assume that a published limit such as five requests per minute is universal. Limits can differ by model, project, tier, billing status, and provider. The scheduler must use the actual configured quota and a safety margin. For a five-RPM bucket, evenly spaced dispatches would be no closer than about twelve seconds apart; token and daily limits can still prevent dispatch.

### 15.4 Queue and request lifecycle

The initial queue should support explicit states such as `queued`, `waiting_for_quota`, `processing`, `completed`, and `failed`. A request should carry a unique request ID, user/tenant ownership, selected provider/model policy, priority, token estimate, creation time, attempt count, and safe status/error metadata.

For a request that cannot be sent immediately:
1. Persist it in the queue.
2. Return a clear pending response and request ID to the client rather than holding a web request open indefinitely.
3. Dispatch it when the relevant quota bucket is available.
4. Persist the result and make it retrievable by the authenticated owner.
5. Notify or allow the client to poll for completion.

Do not claim uninterrupted real-time service when all internal and external options are unavailable. Report that the request is delayed or unavailable.

### 15.5 Retry, fallback, and efficiency

- Use bounded exponential backoff with jitter for retryable rate-limit and transient server errors; honor provider retry-after/reset guidance.
- Do not retry invalid requests, authentication failures, or other non-retryable errors without correcting the cause.
- Use provider batch APIs for suitable non-urgent bulk work rather than consuming interactive request capacity.
- Consider internal Amelio models as fallbacks only when their measured capability is appropriate; do not present a weaker fallback as equivalent to a stronger provider.
- Route to another configured provider only when policy, capability, user settings, privacy, and provider terms permit it.
- Cache or deduplicate only when request semantics and privacy allow it. Never share one user's private/personalized result with another user.
- Track provider health, failures, latency, usage, estimated cost, and quota resets.

Never evade provider limits through key/account rotation or other circumvention. Separate legitimate provider projects may only be used according to the provider's policies and actual project-level quota rules.

### 15.6 Shared-hosting implementation constraint

Smartweb shared hosting must not be assumed to permit persistent Node.js processes, custom daemons, or unattended workers. The initial gateway proof of concept should therefore use a permitted PHP/MySQL request-driven design if that is the viable deployment route: enqueue requests, process only bounded work within permitted requests or an explicitly permitted scheduler/cron, and let clients poll for status. Confirm the account's actual terms, cron availability, execution timeouts, and resource limits before implementation. Do not design a required always-on worker for the Starter shared-hosting environment.

The gateway may later move to a VPS or managed service without changing the client-facing Amelio backend contract.

### 15.7 Security and privacy requirements

- Keep provider credentials server-side; never commit keys to GitHub or ship them in desktop/mobile clients.
- Authenticate and authorize every queue read, result retrieval, and cancellation operation.
- Isolate requests, logs, usage records, and results by user/tenant.
- Minimize prompt/response logging and define retention and deletion behaviour.
- Apply provider fallback only where user data-sharing settings and applicable provider terms allow it.
- Record provider/model used for each request so usage and provenance remain auditable.

## 16. Readiness assessment before coding

### What is ready

- From-scratch model direction and JavaScript/TensorFlow.js/Node.js implementation.
- Local + Colab development workflow.
- First architecture progression: Bigram → Simple RNN → LSTM → Amelio Transformer.
- Character-level Bigram representation and deterministic vocabulary direction.
- Initial curated, public-domain English corpus strategy and split-by-document rule.
- Shared-hosting engineering benchmark and separation of training from deployment.
- Multi-platform and multi-runtime architecture direction.
- Central provider gateway direction, initial provider shortlist, quota dimensions, queue lifecycle, retries, privacy, and hosting constraints.

### What must be specified before the first Bigram training implementation

1. **Corpus manifest:** select the actual public-domain source documents; verify and record rights/reuse status, source URLs, retrieval date, and cleaning steps. The 1–5 MB range is a starting target, not a substitute for selecting the actual data.
2. **Exact Bigram design:** define the transition-count/probability representation, smoothing or zero-count behaviour, loss calculation, and how the model is serialized.
3. **Training and evaluation split:** name the document-level train, validation, and test files; freeze the held-out material.
4. **Generation contract:** define start/end handling, unknown-character behaviour, maximum output length, sampling method, temperature/defaults, and deterministic test mode.
5. **Acceptance criteria:** define baseline metrics and minimum pass thresholds, including loss/perplexity where meaningful, deterministic correctness tests, and basic generation sanity checks. Do not invent a quality claim.
6. **Artifact and inference contract:** specify vocabulary/config/weights format, schema version, numeric representation, compatibility rules, and shared test vectors.
7. **Implementation environment:** pin Node.js and TensorFlow.js versions, package scripts, reproducible seed strategy, and the exact Colab setup.
8. **First implementation boundary:** define the minimal command-line workflow and tests (prepare corpus → train → evaluate → export → load → generate) without prematurely adding chat UI, agents, memory, or Transformer features.

### What must be specified before the first Gateway implementation

1. Confirm which of the planned providers are enabled for the initial release and the exact models/API endpoints to support.
2. Define provider credential configuration and secure storage for the actual hosting environment.
3. Define the backend API contract, authentication/tenant model, and queue/result ownership rules.
4. Define the database queue schema, request priorities, retry limits, polling interval, and maximum work per web request.
5. Define provider-specific quota bucket keys, header/reset parsing, token estimation, safety margins, and cost ceilings.
6. Confirm which background scheduling mechanism is explicitly permitted by the hosting account; otherwise keep processing request-driven.
7. Define privacy, retention, provider fallback consent, and user-facing pending/error states.

### Verdict

**Not all requirements are complete for full coding yet.** The high-level architecture and constraints are sufficiently settled to begin version 0.1 technical specification, repository scaffolding, and isolated compatibility experiments. The Bigram training implementation should begin only after the eight model-specific items above are resolved. Gateway coding is a separate workstream and should begin only after its seven operational/security items are specified. This keeps the first implementation small and avoids building around unverified hosting or provider assumptions.

## 17. Version 0.1 — Character-Level Neural Bigram Specification (APPROVED)

**Status:** Approved by the user on 2026-12-29  
**Scope:** One-character context, next-character prediction, reproducible training and inference. No chat interface, retrieval, memory, tools, external-provider calls, or multi-platform application work is included in this version.

### 17.1 Model definition

Use a trainable character-to-character logits table:

- Let the vocabulary size be V.
- The model has a trainable parameter matrix W with shape V × V.
- Given the previous character ID i, row Wᵢ supplies the logits for the next character.
- Apply softmax to obtain P(next character = j | current character = i).
- Train by minimizing next-character sparse categorical cross-entropy (negative log-likelihood).
- Initialize parameters randomly with a small scale; do not load pretrained weights.
- Implement the training loop in JavaScript using TensorFlow.js.

This is a neural Bigram model: it learns one conditional distribution per preceding character. It has no multi-character context or persistent hidden state.

### 17.2 Text normalization and vocabulary

Proposed deterministic preprocessing:

1. Decode source text as UTF-8.
2. Normalize Unicode to NFC.
3. Convert CRLF and CR line endings to LF.
4. Remove a leading UTF-8 BOM if present.
5. Preserve letter case, punctuation, ordinary spaces, tabs, and newlines; do not lowercase or remove punctuation.
6. Treat each Unicode code point as one character, using code-point-safe iteration in JavaScript rather than indexing UTF-16 code units.
7. Build the vocabulary from the training split only, with deterministic code-point ordering.
8. Reserve fixed IDs for BOS, EOS, and UNK; record all IDs and the vocabulary in the artifact.
9. Map validation/test characters absent from the training vocabulary to UNK. Do not add held-out characters to the vocabulary.

Exact cleaning exceptions, if any, must be recorded in the corpus manifest and applied identically on every run.

### 17.3 Document boundaries and examples

Treat each source work as an independent sequence. For every training document, construct:

[BOS, character_1, character_2, ..., character_n, EOS]

Training examples are adjacent pairs:
- Input: current character ID.
- Target: next character ID.

Do not create a transition from the end of one source document to the beginning of another. Validation and test documents are processed with the same boundaries but are never used for gradient updates.

### 17.4 Proposed initial training configuration

| Setting | Proposed starting value |
|---|---|
| Optimizer | Adam |
| Initial learning rate | 0.01 |
| Batch size | 256 transitions |
| Maximum epochs | 100 |
| Early stopping | Stop when validation loss fails to improve for 8 consecutive epochs |
| Random seed | 42, with deterministic behaviour enabled where supported |
| Training objective | Mean sparse categorical cross-entropy |
| Primary evaluation | Held-out cross-entropy and perplexity |
| Checkpoint selection | Lowest validation loss |

These are starting hyperparameters, not guaranteed optimal values. Record the actual configuration and adjust only through documented experiments. If the chosen TensorFlow.js backend cannot guarantee deterministic operations, document the limitation and test reproducibility at the data/order and inference levels.

### 17.5 Generation contract

Proposed initial generation behaviour:

- Start from BOS unless a caller explicitly supplies a valid starting character.
- At each step, calculate the next-character distribution from the current character ID.
- Default sampling temperature: 1.0.
- Support deterministic greedy/argmax generation for tests.
- Allow seeded sampling for repeatable demonstrations where the implementation supports it.
- Stop when EOS is generated or the configured maximum output length is reached.
- Never emit BOS or UNK as visible output characters; mask these IDs during generation.
- Proposed default maximum: 512 generated characters.
- Do not add top-k, top-p, repetition penalties, or conversation-level prompt handling in version 0.1.

### 17.6 Evaluation and baseline comparison

Evaluate on a fixed, held-out document test set. Report:
- Training, validation, and test cross-entropy.
- Perplexity derived from cross-entropy.
- Vocabulary size and unknown-character rate on validation/test.
- Training duration, epoch count, and best validation epoch.
- Parameter count, artifact size, peak memory, and inference latency where measurable.

Compare the learned Bigram against a simple unigram baseline on the same held-out characters. The minimum functional acceptance gate is that the trained model completes the pipeline without numerical errors, produces finite losses and valid probabilities, beats the unigram baseline on held-out cross-entropy, and passes deterministic inference/artifact round-trip tests. Do not claim useful general conversation ability from this baseline.

No fixed numerical quality threshold should be invented before the corpus and baseline are measured. After the first reproducible run, record observed metrics and set a justified regression threshold for future runs.

### 17.7 Proposed model artifact

Use a versioned, portable artifact containing:
- Artifact schema version and model identifier.
- Architecture identifier (character_bigram).
- Vocabulary and reserved-token IDs.
- Text-normalization and vocabulary-generation version.
- Matrix dimensions and numeric type.
- Learned V × V logits/weights.
- Generation defaults and training metadata.
- Source commit, corpus manifest identifier/hash, and training configuration.

The initial JSON representation is acceptable for this small model and cross-runtime proof of concept. Keep the schema independent of TensorFlow.js serialization so a PHP or other inference implementation can load it. Define shared test vectors containing input IDs, expected logits/probabilities within a documented tolerance, and expected deterministic next-character results.

### 17.8 Minimal version 0.1 command-line workflow

The first implementation should provide a reproducible command-line pipeline:

1. Validate corpus manifest and source files.
2. Normalize text and apply the fixed document-level train/validation/test split.
3. Build vocabulary from training documents only.
4. Build adjacent-character examples with explicit document boundaries.
5. Train the Bigram model.
6. Evaluate against validation/test sets and the unigram baseline.
7. Export the versioned model artifact and metadata.
8. Load the exported artifact independently of the training process.
9. Run deterministic and seeded generation tests.
10. Write a machine-readable experiment report.

Do not build a web UI or provider Gateway as a dependency of this model pipeline.

### 17.9 Decisions still required before implementation

- Select the actual source works and verify their reuse rights for the intended distribution and training use.
- Freeze the document-level train/validation/test manifest.
- Pin Node.js and TensorFlow.js versions and confirm the chosen Colab setup.
- Finalize the artifact schema and numerical tolerance for cross-runtime tests.

Until these items are approved or resolved, this section remains a proposal and does not authorize implementation.


## 18. Version 0.1 corpus — candidate source review (2026-12-29)

The user approved the Version 0.1 model specification. The next preparation task is to select and verify the actual source documents before downloading, cleaning, splitting, or training.

### 18.1 Rights-screening rule

Nigeria's Copyright Act 2022 provides a term of 70 years after the end of the year in which the author dies for ordinary literary works. The Nigerian Copyright Commission's published guidance describes the same life-plus-70-year term. A candidate whose author died well before 1956 is therefore a strong preliminary candidate for expiry in Nigeria by the end of 2025, subject to checking authorship, joint authorship, edition-specific material, translations, illustrations, and any separately protected contributions.

Project Gutenberg explicitly warns that its US public-domain status does not automatically establish status in every other country. Its individual ebook notices and terms must be checked, and the applicable Nigerian law must be considered separately. Do not treat a Project Gutenberg listing alone as worldwide clearance.

### 18.2 Preliminary candidate list

These are candidates for the first corpus, not yet approved or downloaded training inputs:

| Candidate | Author | Author's lifespan | Source record | Preliminary assessment |
|---|---|---:|---|---|
| Pride and Prejudice | Jane Austen | 1775–1817 | https://www.gutenberg.org/ebooks/1342 | Strong candidate; use the plain-text body and exclude modern editorial additions |
| A Tale of Two Cities | Charles Dickens | 1812–1870 | https://www.gutenberg.org/ebooks/98 | Strong candidate; use the plain-text body and exclude modern editorial additions |
| Alice's Adventures in Wonderland | Lewis Carroll | 1832–1898 | https://www.gutenberg.org/ebooks/11 | Strong candidate; inspect edition credits and avoid separately protected modern illustrations |
| The Adventures of Tom Sawyer | Mark Twain | 1835–1910 | https://www.gutenberg.org/ebooks/74 | Strong candidate; use the plain-text body and exclude modern editorial additions |
| The Wonderful Wizard of Oz | L. Frank Baum | 1856–1919 | https://www.gutenberg.org/ebooks/55 | Strong candidate; use the plain-text body and exclude modern editorial additions and separately protected illustrations |
| The Secret Garden | Frances Hodgson Burnett | 1849–1924 | https://www.gutenberg.org/ebooks/113 | Strong candidate; use the plain-text body and exclude modern editorial additions |

The authors' death dates are far earlier than the Nigerian life-plus-70-year term. This is a preliminary screening, not a formal legal opinion or a blanket clearance of every component of each digital edition.

### 18.3 Corpus extraction rules

- Retrieve the plain-text edition where available.
- Keep the original source file unchanged in the preparation workspace.
- Extract only the literary work itself; remove Project Gutenberg headers, footers, license boilerplate, navigation, and unrelated catalog material from the training text.
- Do not include modern introductions, editorial notes, annotations, translations, or illustrations unless their rights are separately checked.
- Record the original source URL, ebook identifier, title, author, author death year, edition/credits, retrieval date, rights-screening notes, and extraction/cleaning operations in the manifest.
- Keep attribution and rights metadata even though source boilerplate is excluded from the training text.
- Do not claim Project Gutenberg endorsement or include its trademark in Amelio branding.

### 18.4 Selection and split policy

The six candidates above provide varied narrative language and are expected to be a practical starting corpus. Actual cleaned byte counts must be measured after extraction; the 1–5 MB range remains a target, not a reason to pad the corpus with unreviewed material.

Split by complete source work. Do not place chapters or random character spans from the same work in both training and evaluation sets. A proposed first split is four complete works for training, one for validation, and one for test. Select the split before training and freeze it in the corpus manifest. Because the validation and test sets each contain only one work, results may be author- or genre-dependent; report that limitation and consider rotating held-out works in later documented experiments.

### 18.5 Current status

- Version 0.1 model design: approved.
- Candidate corpus titles: identified for review.
- Rights screening: preliminary only; final source/edition review remains.
- Source downloads and cleaned text files: not yet committed.
- Final document-level split and corpus manifest: pending.
- No training has started.


## 19. Version 0.1 corpus selection and split — APPROVED 2026-12-29

The user approved the six-book candidate corpus. The source landing pages and plain-text UTF-8 download links were checked on 2026-12-29. The machine-readable record is `data/corpora/amelio-v0.1-en/manifest.json`.

### 19.1 Selected source works and split

| Split | Work | Project Gutenberg ebook |
|---|---|---|
| Train | Pride and Prejudice — Jane Austen | https://www.gutenberg.org/ebooks/1342 |
| Train | A Tale of Two Cities — Charles Dickens | https://www.gutenberg.org/ebooks/98 |
| Train | The Adventures of Tom Sawyer — Mark Twain | https://www.gutenberg.org/ebooks/74 |
| Train | The Wonderful Wizard of Oz — L. Frank Baum | https://www.gutenberg.org/ebooks/55 |
| Validation | Alice's Adventures in Wonderland — Lewis Carroll | https://www.gutenberg.org/ebooks/11 |
| Test | The Secret Garden — Frances Hodgson Burnett | https://www.gutenberg.org/ebooks/113 |

The split is by complete source work and is recorded in the manifest. Do not move passages or chapters across splits. If the final source review disqualifies a work, update the manifest and document the reason before training.

### 19.2 Source verification and limitations

Each landing page exposes a plain-text download option, and its corresponding UTF-8 plain-text URL is recorded in the manifest. Project Gutenberg's source files include notices that users outside the United States must check their own country's laws. The fact that a page labels a work public domain in the USA is not treated as sufficient worldwide clearance.

Nigeria Copyright Act 2022 section 19(1)(a) sets the general term for literary works at 70 years after the end of the year in which the author dies. The original authors' death dates make these six underlying literary works preliminary public-domain candidates in Nigeria. However, the precise digital edition may contain other material with separate authorship or rights.

In particular, the Project Gutenberg Pride and Prejudice text includes a preface by George Saintsbury and references illustrations by Hugh Thomson. The training extraction must omit the preface, illustration placeholders/captions, and all other non-Austen editorial matter. Apply the same principle to any other edition: train on the underlying literary text only, unless every additional contribution has been separately screened.

This is a documented project-level rights screen, not a legal opinion. Preserve source notices and attribution metadata in the manifest.

### 19.3 Download and cleaning status

The web source pages, title/author metadata, and plain-text links were verified on 2026-12-29. The execution environment used for this planning session could not reach Project Gutenberg to retrieve the actual text files. Therefore:
- No raw source text is claimed to have been downloaded.
- No cleaned text or byte-size measurement is claimed.
- No SHA-256 checksums have been generated.
- The manifest keeps download, cleaning, and measurement status as pending.

Next preparation action: retrieve the six plain-text UTF-8 files in a network-enabled development environment, preserve untouched originals, inspect edition-specific contents, extract the underlying works, normalize them under `amelio-char-v1`, calculate hashes and byte sizes, then update the manifest. Only after this integrity review should the corpus split be marked frozen for training.


## 20. Amelio v0.1 Bigram implementation — 2026-12-29

The user approved the six selected corpus works for Amelio v0.1 project use. The cleaned corpus integrity checks passed, and the deterministic character vocabulary contains 91 tokens including BOS, EOS, and UNK. The manifest records `training_ready: true`.

The first implementation is committed in:
- `src/corpus.js`
- `src/bigram.js`
- `scripts/train-bigram-v0.1.js`
- `scripts/generate-bigram-v0.1.js`
- `tests/bigram-v0.1.test.js`
- `docs/17-amelio-v0.1-bigram-implementation.md`

The implementation uses a trainable (V × V) transition-logit matrix, seeded random initialization, Adam at 0.01, batches of 256 transitions, up to 100 epochs, and validation-loss early stopping with patience 8. It exports the best validation checkpoint and reports held-out test metrics against an add-one-smoothed unigram baseline.

**Current gate:** source implementation is committed; local dependency installation, unit tests, a full training run, artifact inspection, and runtime/memory measurements are still pending. Do not report model training as completed until those checks have actually run.
