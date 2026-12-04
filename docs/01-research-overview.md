# 1. Amelio Research and Development Overview

## 1.1 Vision

**Amelio** is an AI assistant developed by **Jamilsoft Technologies**. Its long-term goal is to become a globally accessible, general-purpose AI assistant comparable in product ambition and breadth of use to ChatGPT and Gemini.

This means Amelio is not being developed only as a personal assistant, a customer-support chatbot, or a Jamilsoft ecosystem helper. The intended direction is a broad assistant for people around the world: individuals, learners, professionals, developers, businesses, and general users.

The comparison with ChatGPT and Gemini describes the intended product category and ambition. It does not claim that Amelio currently matches their capabilities, scale, reliability, infrastructure, or performance.

## 1.2 Current phase and initial research baseline

The current phase is research, learning, prototyping, and capability validation. The selected initial model is `Qwen/Qwen3.5-0.8B`. This checkpoint is a practical starting point for learning model adaptation and evaluating small-model capabilities; it is not necessarily the final model or architecture for a global general-purpose assistant.

Confirmed project decisions:

- Assistant identity: Amelio.
- Owner/developer: Jamilsoft Technologies.
- Initial model: `Qwen/Qwen3.5-0.8B`.
- Development environments: Kaggle and Google Colab.
- Model hosting/artifact target: Hugging Face.
- Documentation and experiment repository: `jamilsoft-bot/AI-research`.
- Initial usage contexts: Personal and Public.
- Behaviour target: balanced, professional-friendly.
- Local hardware reference: 4 GB RAM and 1 GB GPU.
- Long-term objective: general-purpose global AI assistant development.

## 1.3 One identity across users

Amelio is the single identity presented to all users. It does not introduce itself using separate Personal and Public product names.

Standard introduction:

> Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?

Amelio should maintain a consistent, balanced, professional-friendly personality. Its language, level of detail, and assistance can adapt to the user's task and preferences without changing its identity.

## 1.4 General-purpose capability direction

The long-term capability programme may include:

1. Natural conversation, instruction following, and dialogue continuity.
2. General knowledge assistance, explanations, research, and learning.
3. Writing, editing, summarization, translation, and communication.
4. Programming, software engineering, debugging, and technical problem solving.
5. Reasoning, planning, mathematics, and analytical tasks.
6. Web search, information retrieval, source evaluation, and current-information workflows.
7. Tool use and agentic task execution with authorization, previews, and appropriate human oversight.
8. User-controlled memory, personalization, and context management.
9. Multilingual support for a global audience.
10. Multimodal interaction, potentially including images, audio, video, and documents.
11. APIs, mobile/web/desktop applications, and integrations.
12. Reliability, security, privacy, safety, accessibility, and scalable service operations.

This is a roadmap of areas to investigate and build progressively. It is not a statement that the selected 0.8B checkpoint already provides these capabilities.

## 1.5 Personal and Public contexts

Personal and Public are initial application contexts under the same Amelio identity:

- **Personal context:** may use a user's authorized private memory, preferences, files, and connected data.
- **Public context:** serves general users and uses only the information and tools authorized for that user and deployment.

The contexts may share a model while using separate prompts/configuration, memory stores, retrieval indexes, permissions, and deployment settings. They are not separate assistant brands.

The architecture must be designed so that one user's private information cannot leak to another user or into public model artifacts.

## 1.6 Model training versus system capabilities

Not every capability should be placed into model weights.

| Capability or requirement | Likely implementation area |
|---|---|
| Assistant identity, tone, response habits | System instructions and behaviour training |
| General task patterns | Model training and prompting |
| Current information and source-backed answers | Search and retrieval systems |
| User-specific knowledge | Private retrieval and user-controlled memory |
| Long-term conversation history | Application-managed memory |
| Tool use and agent workflows | Orchestration, tool interfaces, permissions, and model reasoning |
| Image/audio/document interaction | Appropriate multimodal models and processing systems |
| Authentication and access control | Application and infrastructure security |
| Global availability and performance | Serving infrastructure, monitoring, and scaling |

Fine-tuning alone does not create a complete general-purpose AI product. The product requires coordinated model, data, retrieval, tool, application, security, and infrastructure components.

## 1.7 Research environments

Kaggle and Google Colab are both approved development and experimentation environments. Select between them per experiment based on available accelerators, memory, storage, session limits, package compatibility, and reproducibility. Hugging Face is the intended model/artifact hosting destination; GitHub stores documentation, code, notebooks, and experiment records.

## 1.8 Relationship to other Jamilsoft projects

Amelio is a Jamilsoft Technologies initiative, but it remains a distinct project. It is not automatically part of Jamilsoft Studio, JamilX, KamalERP, or Interexa. Deliberate integrations may be explored later without collapsing their separate product identities or scopes.

## 1.9 Success criteria

Progress should be demonstrated through reproducible evidence, including:

- Baseline and post-training comparisons.
- Measured improvements and regressions across relevant task categories.
- Dataset quality, licensing, privacy, and leakage checks.
- General-purpose task performance rather than identity-only demonstrations.
- Retrieval accuracy, provenance, and access-control tests.
- Tool-use reliability and safe action handling.
- Multilingual and accessibility evaluation as those features are developed.
- Inference cost, latency, memory, uptime, and scaling measurements when infrastructure is tested.

A successful notebook execution is not proof of assistant quality or global product readiness. Conclusions must be limited to the evidence collected.
