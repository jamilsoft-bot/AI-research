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

Amelio will have its own model, initially derived/forked from `Qwen/Qwen3.5-0.8B`. The Qwen checkpoint is the starting foundation for model research and development, not a claim that the initial model already supports the full product vision or will necessarily be the final production model.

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

These are product goals and research directions, not claims that the current 0.8B model already supports them. Capabilities must be developed, tested, and verified in stages.

## Initial research baseline

| Area | Current decision |
|---|---|
| Initial foundation model | `Qwen/Qwen3.5-0.8B` |
| Amelio model direction | Develop an Amelio-owned model derived/forked from the initial foundation |
| Development environments | Kaggle and Google Colab |
| Model and artifact hosting target | Hugging Face |
| Documentation, source, and experiment records | GitHub |
| Local hardware reference | 4 GB RAM + 1 GB GPU |
| MVP assistant profiles | Personal and Business |
| Initial Personal audience | Students and learners |
| Initial Business market | Startups |
| Current work | Research, learning, experiments, and prototypes |

The initial 0.8B checkpoint is a starting point for learning and experimentation. The global product may require larger models, model routing, external tools, retrieval systems, multimodal components, and scalable infrastructure. Any such choices must be supported by experiments and engineering evidence.

## Project relationship and boundaries

Amelio is a Jamilsoft Technologies initiative. The AI Research repository is its research and development workspace. Amelio is distinct from Jamilsoft Studio, JamilX, KamalERP, and Interexa; no automatic technical integration or shared product scope is implied. Future integrations may be considered deliberately when justified.

## Development environments and responsibilities

- **Kaggle:** model experiments, dataset preparation, fine-tuning, and evaluation where the available session resources are suitable.
- **Google Colab:** model experiments, dataset preparation, fine-tuning, and evaluation where the available session resources are suitable.
- **Hugging Face:** model repositories, approved artifacts, and possible inference/deployment services.
- **GitHub:** source code, notebooks, specifications, documentation, and experiment history.
- **Local machine:** lightweight development and testing within its hardware limits.

Use either Kaggle or Colab according to the actual GPU, VRAM, RAM, storage, session duration, and dependency compatibility. Keep workflows portable where practical.

## Research and development sequence

1. Inspect the selected foundation model and record its real capabilities and limitations.
2. Establish a reproducible baseline.
3. Define Amelio's shared identity, Personal and Business profiles, behaviour, safety, and MVP requirements.
4. Build and validate high-quality training and evaluation datasets.
5. Experiment with supervised fine-tuning and parameter-efficient methods where appropriate.
6. Evaluate reasoning, instruction following, factuality, coding, multilingual behaviour, robustness, and safety.
7. Develop retrieval, memory, tool-use, and agentic capabilities at the application/system level.
8. Build and validate Personal and Business profiles, including strict privacy and authorization boundaries.
9. Design the Business management interface and its operational modules incrementally.
10. Investigate multimodal capabilities and scalable serving architecture as later research stages.
11. Publish only approved artifacts and report only verified results.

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
