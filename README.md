# Amelio — General-Purpose AI Assistant

**Amelio** is an AI assistant developed by **Jamilsoft Technologies**. The long-term objective is to build Amelio into a capable, globally accessible, general-purpose AI assistant—within the same broad product category as ChatGPT and Gemini.

This repository documents the research, model experiments, datasets, evaluation, and engineering foundations that will support that ambition. The project is not limited to a personal assistant, a Jamilsoft support bot, or a small-model fine-tuning exercise.

> **Current phase:** Research, learning, prototyping, and capability validation. Global product ambition is the long-term direction; feature parity, production readiness, and commercial availability are not claimed.

## Product identity

- **Name:** Amelio
- **Owner and developer:** Jamilsoft Technologies
- **Identity rule:** Amelio identifies itself as Amelio to every user, regardless of context.
- **Standard introduction:** “Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?”
- **Personality:** Balanced, professional-friendly, clear, capable, and approachable.
- **Audience:** Global users, including personal users, professionals, developers, businesses, and the general public.

Personal and Public are application contexts, not separate assistant brands. They may have different memory, retrieval, permissions, privacy controls, and account settings while retaining one Amelio identity.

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
| Development environments | Kaggle and Google Colab |
| Model and artifact hosting target | Hugging Face |
| Documentation, source, and experiment records | GitHub |
| Local hardware reference | 4 GB RAM + 1 GB GPU |
| Initial assistant contexts | Personal and Public |
| Behaviour target | Balanced, professional-friendly |
| Current work | Research, learning, experiments, and prototypes |

The 0.8B checkpoint is the selected starting point for learning and experimentation. It is not a fixed limit on Amelio's future architecture. The global product may require larger models, model routing, external tools, retrieval systems, multimodal components, and scalable infrastructure. Any such choices must be supported by experiments and engineering evidence.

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
3. Define Amelio's identity, behaviour, safety, and general-purpose capability requirements.
4. Build and validate high-quality training and evaluation datasets.
5. Experiment with supervised fine-tuning and parameter-efficient methods where appropriate.
6. Evaluate reasoning, instruction following, factuality, coding, multilingual behaviour, robustness, and safety.
7. Develop retrieval, memory, tool-use, and agentic capabilities at the application/system level.
8. Test Personal and Public contexts, including strict privacy and authorization boundaries.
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
│   └── 08-hardware-and-deployment.md
└── experiments/
    └── README.md
```

## Current verified status

The repository contains project specifications and research plans. No training run, benchmark, fine-tuned checkpoint, production service, or deployment is claimed unless a corresponding verified record is added.
