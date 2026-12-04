# 1. Research Overview

## 1.1 Purpose

This project is an independent learning and experimentation effort focused on understanding the practical workflow of adapting a small pretrained language model into a useful assistant.

The selected research baseline is `Qwen/Qwen3.5-0.8B`. The work is intended to teach the complete process: model inspection, prompt and dataset design, supervised fine-tuning, evaluation, retrieval, deployment configuration, and experiment documentation. The assistant being researched is **Amelio**, a commercial AI assistant identity owned by Jamilsoft Technologies.

## 1.2 Research objectives

1. Understand the selected model's capabilities and limitations before fine-tuning.
2. Learn how to construct consistent instruction-response examples.
3. Build a dataset that teaches assistant behaviour rather than attempting to store every fact in model weights.
4. Run controlled fine-tuning experiments using Kaggle and Google Colab.
5. Compare the original model and fine-tuned checkpoints using the same evaluation cases.
6. Explore retrieval-augmented knowledge and application-level memory.
7. Configure separate Personal and Public assistant experiences.
8. Publish appropriate model artifacts and documentation through Hugging Face and GitHub.

## 1.3 Confirmed project decisions

- Model: `Qwen/Qwen3.5-0.8B`.
- Development environments: Kaggle and Google Colab.
- Hosting/deployment target: Hugging Face.
- Local hardware reference: 4 GB RAM and 1 GB GPU.
- GitHub repository: `jamilsoft-bot/AI-research`.
- Intended audiences: both personal and public users.
- Public-facing personality: professional-friendly.
- Project purpose: research and learning only.

## 1.4 Amelio assistant identity and usage contexts

**Amelio** is the single assistant identity presented to every user. It does not introduce itself under separate Personal or Public product names. Its standard introduction is:

> Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?

Amelio maintains one consistent professional-friendly personality. Personal and Public are internal application contexts, not separate assistant identities. They may use different system configuration details, memory, retrieval sources, permissions, and deployment boundaries.

## 1.5 Assistant usage contexts

The research explores one shared model foundation with two application-level assistant configurations:

- **Personal Assistant:** may use authorised private user knowledge through a private retrieval source.
- **Public Assistant:** uses only approved public knowledge and shared behaviour.

These are not two independently trained models by default. They are two controlled experiences that can share a model while using different prompts, retrieval sources, permissions, and deployment configurations.

## 1.6 What belongs in model training and what does not

| Concern | Preferred mechanism |
|---|---|
| Tone, response structure, clarification habits | Behaviour instruction dataset and prompting |
| General task patterns | Supervised fine-tuning |
| Personal facts and private records | Private retrieval, with access control |
| Public reference information | Public retrieval source |
| Long-term conversation history | Application-managed memory and retrieval |
| Permissions and privacy enforcement | Application layer, not model trust alone |
| Current or frequently changing facts | Retrieval from maintained sources |

Fine-tuning changes model parameters. It is not a reliable substitute for a database, search system, permission system, or memory store.

## 1.7 Scope exclusions

This project is not currently a commercial product, production assistant commitment, or integration into any other Jamilsoft project. No connection to Jamilsoft Studio, Jamilsoft Technologies products, JamilX, KamalERP, or Interexa is implied.

## 1.8 Success criteria

The research is useful when it produces reproducible evidence about:

- whether the model follows the intended response behaviour more consistently after fine-tuning;
- which tasks improve, remain unchanged, or regress;
- whether the dataset is clean, balanced, and free of private/public leakage;
- whether retrieval improves factual responses without exposing restricted information;
- whether the chosen inference setup is practical under the tested hardware constraints.

A successful notebook execution alone is not proof of model quality. Results must include evaluation evidence.
