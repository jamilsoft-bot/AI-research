# AI Research — Qwen3.5-0.8B

A standalone experimental project for learning how small language models work, preparing datasets, fine-tuning a pretrained model, evaluating its behaviour, and documenting the results.

> **Project status:** Research and learning only. This repository is a documentation and experiment workspace, not a production product.

## Research baseline

| Area | Decision |
|---|---|
| Model | `Qwen/Qwen3.5-0.8B` |
| Development environments | Kaggle and Google Colab |
| Model hosting / deployment target | Hugging Face |
| Local hardware reference | 4 GB RAM + 1 GB GPU |
| Documentation and experiment records | GitHub |
| Intended assistant audiences | Personal and public |
| Client-facing personality | Professional-friendly |

The assistant's name is **Amelio**. Amelio identifies itself as Amelio to both personal and public users. It uses one shared model foundation with two application-level contexts—Personal and Public. The identity and conversational personality remain consistent; memory, retrieval sources, permissions, and data access differ by context. The standard introduction is: “Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?”

## Important scope boundary

This is an independent research project. It is **not** part of Jamilsoft Studio, Jamilsoft Technologies product development, JamilX, KamalERP, or Interexa. Research outcomes do not automatically become product commitments.

## What this repository contains

- [Research overview](docs/01-research-overview.md)
- [Model selection](docs/02-model-selection.md)
- [Assistant behaviour specification](docs/03-assistant-behaviour.md)
- [Dataset architecture](docs/04-dataset-architecture.md)
- [Training plan](docs/05-training-plan.md)
- [Kaggle and Google Colab workflow](docs/06-colab-workflow.md)
- [Evaluation plan](docs/07-evaluation-plan.md)
- [Hardware and deployment constraints](docs/08-hardware-and-deployment.md)
- [Experiment log](experiments/README.md)

## Research sequence

1. Establish the base-model baseline before training.
2. Prepare and validate a high-quality instruction dataset.
3. Fine-tune with a parameter-efficient method such as LoRA; investigate QLoRA where the runtime supports it.
4. Compare the fine-tuned model with the original model.
5. Add retrieval for knowledge that should not be embedded in model weights.
6. Test Amelio's Personal and Public configurations independently while preserving one shared assistant identity.
7. Record results, limitations, failures, and reproducible settings.

## Principles

- Evidence over assumptions: never report an experiment as successful without a recorded result.
- Keep private knowledge out of public datasets and public deployments.
- Prefer retrieval for changing or extensive knowledge.
- Treat model capability and application capability as separate things.
- Record model, dataset, training configuration, evaluation method, and artifact versions.
- A small model has limited capacity; do not assume fine-tuning will give it capabilities it cannot reliably learn.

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

## Current state

The project specification is documented. No training run, benchmark, fine-tuned checkpoint, or deployment is claimed by this repository yet. Those should be added only after they are actually performed and verified.
