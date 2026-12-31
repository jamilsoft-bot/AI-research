# Amelio — General-Purpose AI Assistant

**Amelio** is an AI assistant developed by **Jamilsoft Technologies**. The long-term objective is to build Amelio into a capable, globally accessible, general-purpose AI assistant—within the same broad product category as ChatGPT and Gemini.

This repository documents the research, model experiments, datasets, evaluation, and engineering foundations that will support that ambition. The MVP begins with two assistant profiles under one Amelio identity: **Amelio Personal** and **Amelio Business**.

> **Current phase:** Research, learning, prototyping, and capability validation. Global product ambition is the long-term direction; feature parity, production readiness, and commercial availability are not claimed.

## Product identity

- **Name:** Amelio
- **Owner and developer:** Jamilsoft Technologies
- **Identity rule:** Amelio identifies itself as Amelio to every user, regardless of assistant profile.
- **Standard introduction:** “Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?”
- **Core personality:** Balanced, professional-friendly, clear, capable, approachable, proactive, and action-oriented.
- **Personality adaptation:** Personal and Business share the same core personality but use different communication styles.

## MVP assistant profiles

### Amelio Personal
- Initial audience focus: students and learners, without excluding other individual users.
- Broad assistance: conversation, questions and answers, research, writing, education, programming, planning, mathematics, document analysis, translation, and personal productivity.
- Short-term conversational memory and long-term user memory.
- User controls to view, add, edit, and delete memories.
- External tool support is included in the MVP direction.

### Amelio Business
- Initial target market: startups, without permanently excluding other business categories.
- Business functions: management, customer support, marketing and sales, finance and accounting assistance, HR, inventory, research and analysis, reporting, project management, communication, workflow automation, and decision support.
- Intended interaction: a complete business management interface.
- Exact business modules, connected systems, organisational memory, employee roles, and execution permissions remain under survey and design.

Personal and Business are distinct backend assistant profiles/configurations, not separate brands. They may have different instructions, memory stores, knowledge bases, tools, permissions, workflows, interfaces, and model configurations. They may share the Amelio model and common infrastructure, subject to strict privacy and data-isolation controls.

## Product and model strategy

Amelio is intended to combine:
1. Conversational AI.
2. Intelligent task execution.
3. Autonomous AI-agent capabilities, within authorised boundaries.

Its primary competitive strength is **productivity and task execution**, followed by **intelligence and reasoning**. Amelio should progressively identify relevant problems and opportunities proactively, not merely wait for questions. Proactive recommendations and actions must respect user consent, privacy, permissions, and approval policies.

Amelio will have its own language model trained from randomly initialized parameters. No pretrained checkpoint, including Qwen, will be used as the starting weights. External AI providers may be accessed through Amelio's provider gateway for optional online capabilities; they are not the foundation or source weights of Amelio Model.

## Long-term product direction

Amelio is intended to grow into a general-purpose assistant that can progressively support:
- Natural, multi-turn conversation and instruction following.
- Research, explanations, learning, writing, and summarization.
- Programming, software development, debugging, and technical assistance.
- Reasoning, planning, analysis, and problem solving.
- Web-connected information retrieval and source-aware answers.
- Personalization, user-controlled memory, and contextual assistance.
- Tool use and agentic workflows with appropriate user authorization.
- Multilingual interaction and accessibility for users across regions.
- Image, audio, document, and other multimodal capabilities as the architecture permits.
- APIs, applications, and integrations for individuals and organizations.

These are product goals and research directions, not claims that the current model supports them. Capabilities must be developed, tested, and verified in stages.

## Initial research baseline

| Area | Current decision |
|---|---|
| Initial foundation model | None; train from scratch |
| Amelio model direction | Amelio-owned model, randomly initialized |
| Implementation | JavaScript, TensorFlow.js, Node.js |
| Development environments | Local machine and Google Colab |
| Model and artifact hosting | To be selected after artifact and deployment tests |
| Documentation, source, and experiment records | GitHub |
| Local hardware reference | 4 GB RAM + 1 GB GPU (planning reference only) |
| Shared-hosting benchmark | 512 MB RAM, 1 CPU core, CPU-only (target to measure) |
| MVP assistant profiles | Personal and Business |
| Initial Personal audience | Students and learners |
| Initial Business market | Startups |
| Current work | Research, learning, experiments, and prototypes |

Amelio Model is currently planned from scratch, beginning with an approved character-level Bigram Version 0.1, followed by Simple RNN, LSTM, and Amelio's own Transformer. The global product may require larger models, model routing, external tools, retrieval systems, multimodal components, and scalable infrastructure. Any such choices must be supported by experiments and engineering evidence.

## Project relationship and boundaries

Amelio is a Jamilsoft Technologies initiative. The AI Research repository is its research and development workspace. Amelio is distinct from Jamilsoft Studio, JamilX, KamalERP, and Interexa; no automatic technical integration or shared product scope is implied. Future integrations may be considered deliberately when justified.

## Development environments and responsibilities

- **Local machine:** source development, debugging, lightweight training experiments, and tests within available resources.
- **Google Colab:** compute-heavy experiments and training, with Node.js and TensorFlow.js installed for the project workflow.
- **GitHub:** source code, specifications, documentation, tests, and experiment history.
- **Artifact hosting:** choose after validating portable model artifacts, access needs, and cost; no provider is fixed yet.

Use either Kaggle or Colab according to the actual GPU, VRAM, RAM, storage, session duration, and dependency compatibility. Keep workflows portable where practical.

## Research and development sequence

1. Define and validate the from-scratch Bigram baseline and its corpus.
2. Implement a reproducible JavaScript/TensorFlow.js training and evaluation loop.
3. Progress through Simple RNN, LSTM, and Amelio Transformer stages, one version at a time.
4. Define portable model artifacts and compatible inference runtimes.
5. Build the application orchestration and external-provider gateway as separate system layers.
6. Develop retrieval, memory, tool-use, and agentic capabilities at the application/system level.
7. Build and validate Personal and Business profiles with strict privacy and authorization boundaries.
8. Design the Business management interface and operational modules incrementally.
9. Investigate multimodal capabilities and scalable serving architecture as later research stages.
10. Publish only approved artifacts and report only verified results.

## Principles

- Evidence over assumptions: never report an experiment as successful without recorded results.
- Do not claim parity with established assistants without broad, independent evaluation.
- Keep private information out of public datasets, checkpoints, and deployments.
- Use retrieval for current, extensive, or user-specific knowledge where appropriate.
- Enforce permissions in the application and infrastructure, not through model prompts alone.
- Treat model capability, application capability, and product readiness as different things.
- Record model, dataset, configuration, evaluation method, and artifact versions.
- Preserve failures and regressions as part of the research record.
- Design for international users, languages, accessibility, reliability, and responsible use.

## Repository map

```
.
├── README.md
├── docs/
│   ├── 01-research-overview.md
│   ├── 02-model-selection.md
│   ├── 03-assistant-behaviour.md
│   ├── 04-dataset-architecture.md
│   ├── 05-training-plan.md
│   ├── 06-colab-workflow.md
│   ├── 07-evaluation-plan.md
│   ├── 08-hardware-and-deployment.md
│   └── 09-development-survey.md
└── experiments/
    └── README.md
```

## Current verified status

The repository contains project specifications and research plans. No training run, benchmark, fine-tuned checkpoint, production service, or deployment is claimed unless a corresponding verified record is added.

## Development survey

The live MVP requirements survey, including confirmed decisions and unanswered questions, is maintained in [docs/09-development-survey.md](docs/09-development-survey.md).


## Latest model-development decision (2026-12-29)

The model-development direction has been updated. **Amelio Model will be trained from scratch**, beginning with a small neural language model and progressing toward an Amelio-designed Transformer. It will use JavaScript, TensorFlow.js, and Node.js. The project will use a hybrid workflow: local development and testing, with Google Colab for compute-heavy experiments while retaining the Node.js/TensorFlow.js implementation.

The initial deployment engineering benchmark is minimum-resource shared hosting (512 MB RAM, one CPU core, CPU-only). Training will not run on shared hosting; the hosting target is lightweight inference. Actual Node.js process and TensorFlow.js backend compatibility must be verified against a representative host.

This decision supersedes earlier references in this README to Qwen as Amelio's initial model checkpoint. See [the authoritative from-scratch development plan](docs/10-from-scratch-model-plan.md) for the version roadmap, constraints, release gates, and open decisions.


### Confirmed initial model architecture progression (2026-12-29)

The approved sequence is **Bigram → Simple RNN → LSTM → Amelio Transformer**. We will implement and evaluate each stage before advancing, one version at a time. The bigram model is the first from-scratch baseline. Exact version numbering and the version 0.1 tokenizer/text representation, dataset, and acceptance criteria remain open. See [docs/10-from-scratch-model-plan.md](docs/10-from-scratch-model-plan.md).


## Multi-platform and multi-runtime direction (2026-12-29)

Amelio is intended to support **online web, desktop, and mobile applications**. The model should remain separate from its inference runtime and application interface: the same documented model artifacts may be executed by different compatible inference engines.

PHP is being considered for the first small online inference proof of concept because the initial Bigram model is simple and Smartweb supports PHP. It is not yet a final runtime commitment. Desktop and mobile may use local JavaScript inference where device and runtime testing supports it. Online inference can remain available as an alternative.

A multi-model system may reduce hosting demand when it routes each task to a suitable small model and loads only the model needed for that task. It does not inherently reduce resource use: simultaneous models, ensembles, and frequent model switching can increase memory, CPU, storage, and latency. See [the from-scratch model plan](docs/10-from-scratch-model-plan.md) and [hardware and deployment constraints](docs/08-hardware-and-deployment.md).


## Amelio Gateway and external provider access (2026-12-29)

All Amelio applications are intended to communicate with Amelio's backend orchestration layer. They must not call external AI providers directly. A central Amelio Gateway will mediate provider requests, beginning with adapters for Gemini, Groq, OpenRouter, and Cloudflare where access and terms permit.

The gateway design includes provider/model-specific quota tracking (requests and tokens per minute/day, concurrency, and cost where available), request scheduling and queues, bounded retries with exponential backoff and jitter, provider reset-time tracking, usage records, and policy-aware fallback. It must respect each provider's actual quota scope and terms; it must not evade limits through account/key rotation. Provider fallback must also respect user privacy, data-sharing settings, and provider terms.

This is an application infrastructure component, separate from training Amelio Model. The first implementation can be request-driven and database-backed if the shared host prohibits persistent workers. Smartweb's shared-hosting restrictions must be respected; no persistent worker or custom service is assumed to be permitted. See [docs/10-from-scratch-model-plan.md](docs/10-from-scratch-model-plan.md) and [docs/08-hardware-and-deployment.md](docs/08-hardware-and-deployment.md).

## Coding readiness (2026-12-29)

The project has enough agreed direction to begin **small, reversible foundation work and the version 0.1 specification**, but it is **not yet ready for full Bigram training implementation**. Before the first model code is written, version 0.1 still needs its exact corpus/source manifest, model and training specification, evaluation split and acceptance thresholds, generation rules, artifact schema, and runnable test plan. The provider gateway also needs its own first-release scope and deployment-compatible queue/scheduling design. See the open-decision and readiness sections in docs/10.


## Amelio v0.1 Bigram implementation (2026-12-29)

The corpus has been approved for this project, and its six cleaned documents, deterministic 91-token vocabulary, and integrity report have been verified. The first TensorFlow.js/Node.js character-Bigram implementation is now available:

- `src/corpus.js` — independent document encoding and transition extraction.
- `src/bigram.js` — seeded transition-logit matrix and sparse negative log-likelihood.
- `scripts/train-bigram-v0.1.js` — Adam training, validation early stopping, best-checkpoint export, and held-out unigram comparison.
- `scripts/generate-bigram-v0.1.js` — greedy or seeded-sampling generation.
- `tests/bigram-v0.1.test.js` — initial encoding and generation tests.
- `docs/17-amelio-v0.1-bigram-implementation.md` — implementation contract and run instructions.

Install dependencies with `npm install`, run `npm test`, then start training with `npm run train:bigram`. The portable default uses pure JavaScript `@tensorflow/tfjs` 4.22.0 on CPU for Windows + Node.js 24.11.1 compatibility. An optional Linux/CUDA path installs `@tensorflow/tfjs-node-gpu@4.22.0` separately for Colab GPU training. Backend selection is automatic by default (GPU when available, otherwise CPU), and can be forced with `AMELIO_TF_BACKEND=cpu` or `AMELIO_TF_BACKEND=gpu`. Run `npm run check:backend` to verify the actual runtime before training. See the Colab GPU workflow in [docs/17-amelio-v0.1-bigram-implementation.md](docs/17-amelio-v0.1-bigram-implementation.md). The implementation has not yet been verified on a Colab CUDA runtime; no trained checkpoint or performance result is claimed.


## Commercial direction (2026-12-30)

Amelio is a commercial Jamilsoft Technologies product. The confirmed distribution strategy is **both** a centrally operated online service (Amelio Cloud) and separately licensed customer-managed deployments. Amelio Personal and Amelio Business remain offerings under one Amelio identity. Subscription tiers, prices, API billing, deployment entitlements, and launch scope are not yet finalised. See [docs/18-amelio-commercial-strategy.md](docs/18-amelio-commercial-strategy.md).

## Platform architecture (2026-12-30)

The repository is the source of truth for development on the local desktop. The first local web/inference environment is PHP served through the existing XAMPP installation; the first PHP inference implementation is a proof of concept for the Bigram artifact. Model training remains JavaScript with TensorFlow.js in Node.js. The architecture separates model artifacts, inference runtimes, application services, provider gateway, interfaces, and commercial controls. See [docs/19-amelio-platform-architecture.md](docs/19-amelio-platform-architecture.md).


## Confirmed JamilX-powered Amelio architecture and naming (2026-12-30)

JamilX is the primary backend and platform for Amelio, and JamilX Core itself will use Amelio. The Amelio Model remains independent of JamilX. Inference is implemented separately as a JamilX script or App, not inside JamilX Core. The central Amelio Cloud SaaS platform is a JamilX application at `Apps/Amelio`. Desktop and other installable clients authenticate through this central JamilX-powered cloud platform; supported clients may additionally provide local inference. Amelio Agents and Amelio Plugins are platform capabilities with controlled permissions and interfaces. See [docs/19-amelio-platform-architecture.md](docs/19-amelio-platform-architecture.md) and [docs/20-amelio-naming-and-system-boundaries.md](docs/20-amelio-naming-and-system-boundaries.md). This confirmed architecture supersedes any earlier wording in this README that described JamilX as merely a possible future integration.


## External provider economics (2026-12-30)

Amelio's commercial and technical design must account for the real cost of optional external model/API providers, including providers such as Google Gemini and OpenAI, as well as other approved providers. Provider charges are distinct from the cost of running Amelio Model and JamilX infrastructure. The platform must track provider/model usage, applicable input/output token or request charges, currency, pricing version, retries, failed requests that are billable, and estimated versus confirmed costs where provider reporting differs. User-facing plans, usage limits, and internal routing must account for these costs. See docs/18 and docs/19 for the provider economics and controls.