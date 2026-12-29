# 1. Amelio Research and Development Overview

## 1.1 Vision

**Amelio** is an AI assistant developed by **Jamilsoft Technologies**. Its long-term goal is to become a globally accessible, general-purpose AI assistant comparable in product ambition and breadth of use to ChatGPT and Gemini.

The MVP begins with two assistant profiles under one end-user identity: **Amelio Personal** and **Amelio Business**. Personal initially focuses on students and learners; Business initially focuses on startups. These are starting market priorities, not permanent restrictions on who may use Amelio.

The comparison with ChatGPT and Gemini describes the intended product category and ambition. It does not claim that Amelio currently matches their capabilities, scale, reliability, infrastructure, or performance.

## 1.2 Current phase and model direction

The current phase is research, learning, prototyping, and capability validation. The selected initial foundation is `Qwen/Qwen3.5-0.8B`.

A confirmed project requirement is that **Amelio will have its own model**, initially derived/forked from Qwen3.5-0.8B. The selected Qwen checkpoint is the starting foundation for Amelio's model development; it is not necessarily the final model or architecture for a global general-purpose assistant. The exact technical method for producing and maintaining Amelio model revisions must be documented as experiments are conducted.

Confirmed project decisions:
- Assistant identity: Amelio.
- Owner/developer: Jamilsoft Technologies.
- Amelio model direction: develop an Amelio-owned model derived/forked from the initial Qwen3.5-0.8B foundation.
- Development environments: Kaggle and Google Colab.
- Model hosting/artifact target: Hugging Face.
- Documentation and experiment repository: `jamilsoft-bot/AI-research`.
- MVP assistant profiles: Personal and Business.
- Initial Personal audience: students and learners.
- Initial Business market: startups.
- Primary competitive strength: productivity and task execution.
- Secondary competitive strength: intelligence and reasoning.
- Operating direction: proactively identify problems and opportunities.
- Personality: shared core personality, adapted communication styles.
- Local hardware reference: 4 GB RAM and 1 GB GPU.
- Long-term objective: general-purpose global AI assistant development.

## 1.3 One identity, two assistant profiles

Amelio is the single identity presented to every end user. Personal and Business are distinct assistant profiles and backend configurations, not separate brands.

Standard introduction:

> Hello! I'm Amelio, your AI assistant developed by Jamilsoft Technologies. How can I help you today?

Both profiles share a balanced, professional-friendly, clear, capable and approachable core personality. Their communication adapts to context:
- **Amelio Personal:** more conversational, adaptable and individually oriented.
- **Amelio Business:** more professional, structured, analytical and operationally focused.

The profiles may have different instructions, memory stores, knowledge bases, tools, permissions, workflows, interfaces and model configurations. They may share the Amelio model and common services where appropriate.

## 1.4 MVP profile requirements

### Amelio Personal

Initial audience focus: students and learners. The confirmed MVP capability scope includes:
1. General conversations and questions/answers.
2. Research and information.
3. Writing and editing.
4. Education and tutoring.
5. Programming and technical assistance.
6. Planning and organisation.
7. Mathematical reasoning.
8. Document analysis.
9. Translation.
10. Personal productivity.

Personal is intended to support short-term conversational memory and long-term user memory. Users should be able to view, add, edit and delete their memories. External tool support is included in the MVP direction. Specific tools and execution permissions remain to be defined.

### Amelio Business

Initial target market: startups. The confirmed business-function scope includes:
1. Business management.
2. Customer support.
3. Marketing and sales.
4. Finance and accounting assistance.
5. Human resource management.
6. Inventory and stock management.
7. Business research and analysis.
8. Report generation.
9. Project management.
10. Business communication.
11. Workflow automation.
12. Decision support.

The intended interaction is through a complete business management interface. This does not automatically mean every business system must be built from scratch in the first release. The exact modules, integrations, organisational memory, employee roles and execution permissions remain to be specified.

## 1.5 Shared intelligence and proactive operation

Amelio's product direction combines:
1. Conversational AI.
2. Intelligent task execution.
3. Autonomous AI-agent capabilities.

Productivity and task execution are the primary competitive strength; intelligence and reasoning are the secondary strength. Amelio should progressively identify relevant problems and opportunities proactively, rather than only responding to explicit questions.

Proactive operation may include noticing relevant information, identifying risks or opportunities, anticipating needs, recommending next steps and initiating permitted tasks. It must not mean unrestricted autonomy. User consent, privacy, permissions, risk controls and approval boundaries must be enforced by the surrounding application and infrastructure.

## 1.6 General-purpose capability direction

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

This is a roadmap of areas to investigate and build progressively. It is not a statement that the initial 0.8B model already provides these capabilities.

## 1.7 Model training versus system capabilities

Not every capability should be placed into model weights.

| Capability or requirement | Likely implementation area |
|---|---|
| Assistant identity, tone, response habits | System instructions and behaviour training |
| General task patterns | Model training and prompting |
| Current information and source-backed answers | Search and retrieval systems |
| User-specific knowledge | Private retrieval and user-controlled memory |
| Long-term conversation history | Application-managed memory |
| Tool use and agent workflows | Orchestration, tool interfaces, permissions, and model reasoning |
| Business workflows and records | Business application services, integrations and access controls |
| Image/audio/document interaction | Appropriate multimodal models and processing systems |
| Authentication and access control | Application and infrastructure security |
| Global availability and performance | Serving infrastructure, monitoring, and scaling |

Fine-tuning alone does not create a complete general-purpose AI product. The product requires coordinated model, data, retrieval, tool, application, security, and infrastructure components.

## 1.8 Privacy and profile separation

Personal memory must be private to the authorised individual. Business knowledge and records must be isolated by organisation and governed by employee roles and permissions. One user's or organisation's private information must not leak into another context or into public model artifacts.

The model must not be treated as the security boundary. Application-level authorization must be enforced before retrieval, tool execution and data disclosure.

## 1.9 Research environments

Kaggle and Google Colab are both approved development and experimentation environments. Select between them per experiment based on available accelerators, memory, storage, session limits, package compatibility, and reproducibility. Hugging Face is the intended model/artifact hosting destination; GitHub stores documentation, code, notebooks, and experiment records.

## 1.10 Relationship to other Jamilsoft projects

Amelio is a Jamilsoft Technologies initiative, but it remains a distinct project. It is not automatically part of Jamilsoft Studio, JamilX, KamalERP, or Interexa. Deliberate integrations may be explored later without collapsing their separate product identities or scopes.

## 1.11 Success criteria

Progress should be demonstrated through reproducible evidence, including:
- Baseline and post-training comparisons.
- Measured improvements and regressions across relevant task categories.
- Dataset quality, licensing, privacy, and leakage checks.
- General-purpose task performance rather than identity-only demonstrations.
- Retrieval accuracy, provenance, and access-control tests.
- Tool-use reliability and safe action handling.
- Personal memory controls and privacy-boundary tests.
- Business data isolation, role enforcement and workflow reliability tests.
- Multilingual and accessibility evaluation as those features are developed.
- Inference cost, latency, memory, uptime, and scaling measurements when infrastructure is tested.

A successful notebook execution is not proof of assistant quality or global product readiness. Conclusions must be limited to the evidence collected.


## 1.12 Model-development decision update — 2026-12-29

The model-origin decision has changed. Amelio Model is now to be trained **from scratch**, using randomly initialized parameters rather than starting from Qwen3.5-0.8B or another pretrained checkpoint. The implementation target is JavaScript, TensorFlow.js, and Node.js. The architecture strategy is to begin with a small, understandable language model and progressively develop an Amelio Transformer.

This update supersedes the Qwen-based foundation statements in sections 1.2 and 1.9. The broader Amelio assistant product vision and profile requirements remain in place. See [the from-scratch model plan](10-from-scratch-model-plan.md).


## 1.13 Initial architecture progression — confirmed 2026-12-29

The approved model-development progression is **Bigram → Simple RNN → LSTM → Amelio Transformer**. Each architecture is a staged learning and implementation milestone, with evaluation before progression. The initial bigram model establishes the smallest next-token prediction baseline and end-to-end training pipeline. Exact version mapping and the first text representation/tokenization method remain to be specified. See [the from-scratch model plan](10-from-scratch-model-plan.md).
