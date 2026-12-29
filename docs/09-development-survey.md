# Amelio Development Survey — MVP Requirements

**Project:** Amelio AI  
**Owner and developer:** Jamilsoft Technologies  
**Purpose:** Record product decisions for the Amelio MVP and establish the requirements that will guide its architecture and development roadmap.

> **Survey status:** In progress. Confirmed answers are recorded below. Unanswered questions remain open and must not be treated as approved requirements.

## 1. Established project direction

The following decisions were established before this survey:

| Area | Established direction |
|---|---|
| Product identity | One assistant identity: Amelio |
| Developer | Jamilsoft Technologies |
| MVP assistant profiles | Amelio Personal and Amelio Business |
| Backend arrangement | Separate assistant profiles/configurations; they may share an underlying AI foundation |
| Model ownership | Amelio will have its own model, derived/forked from Qwen3.5-0.8B as the initial foundation |
| Development environments | Kaggle and Google Colab |
| Model/artifact hosting target | Hugging Face |
| Documentation and source | GitHub, repository `jamilsoft-bot/AI-research` |
| Long-term ambition | Develop Amelio into a capable, general-purpose global AI assistant |
| Current phase | Research, learning, prototyping and capability validation |

The Qwen3.5-0.8B model is the initial foundation for Amelio's own model development. This does not imply that the initial small model already supports every planned capability or will necessarily be the final production model.

## 2. Shared product identity and architecture

Amelio has one name and identity from the end-user perspective. Personal and Business are different assistant profiles/products within the same Amelio identity, not separate brands.

The two profiles may have different:
- System instructions and communication configurations.
- Memory stores and knowledge bases.
- Tools and external integrations.
- Permissions, roles and approval policies.
- User interfaces and workflows.
- Model configurations or model-routing policies, if justified.

They may share the Amelio model, common intelligence services and infrastructure. Sharing must never permit private personal information or one organisation's data to leak into another user's or organisation's context.

## 3. Confirmed survey answers

### Part A — Product strategy

| ID | Question | Confirmed answer |
|---|---|---|
| A1 | What should Amelio primarily be? | **D — A combination of conversational AI, intelligent task execution and autonomous AI-agent capabilities.** |
| A2 | Primary competitive strength | **B first — Productivity and task execution.** |
| A2 | Secondary competitive strength | **A second — Intelligence and reasoning.** |
| A3 | How should Amelio operate? | **C — Proactively identify problems and opportunities.** |
| A4 | Personality across Personal and Business | **B — Same core personality, with different communication styles.** |

Shared personality direction: balanced, professional-friendly, clear, capable, approachable, proactive and action-oriented.

- **Amelio Personal:** more conversational, adaptable and individually oriented.
- **Amelio Business:** more professional, structured, analytical and operationally focused.

Proactive behaviour does not mean unrestricted autonomy. Monitoring, recommendations and execution must respect user consent, permissions, privacy and configured approval boundaries.

### Part B — Amelio Personal

| ID | Question | Confirmed answer |
|---|---|---|
| B1 | Initial target audience | **C — Students and learners.** This is the initial audience focus, not an exclusion of other individual users. |
| B2 | MVP capabilities | **All listed capabilities (A–K).** |
| B3 | Memory | **D — Both short-term conversational memory and long-term user memory.** |
| B4 | User control over memory | **E — All controls:** view, add, edit and delete memories. |
| B5 | External tools | **A — Include external tool support from the MVP.** |

Amelio Personal's confirmed MVP capability scope:
1. General conversations.
2. Questions and answers.
3. Research and information.
4. Writing and editing.
5. Education and tutoring.
6. Programming and technical assistance.
7. Planning and organisation.
8. Mathematical reasoning.
9. Document analysis.
10. Translation.
11. Personal productivity.

Personal memory must be private, user-authorised and controllable. External tools must be permission-aware; the exact integrations and execution policy remain open for later survey decisions.

### Part C — Amelio Business

| ID | Question | Confirmed answer |
|---|---|---|
| C1 | Initial target market | **D — Startups.** This is the initial market focus, not a permanent exclusion of other business categories. |
| C2 | Business functions | **All listed functions (A–L).** |
| C3 | How should a business interact with Amelio? | **D — Through a complete business management interface.** |
| C4 | Should Amelio Business understand individual businesses? | **D — All of the above, with the depth and availability of business knowledge and organisational memory depending on the user's subscription.** |
| C5 | Should Amelio Business execute business operations? | **D — Autonomous execution within authorised boundaries.** |
| C6 | How should employees interact with Amelio? | **C — Role-based access for employees.** |
| C7 | Should each business have an isolated knowledge base and memory? | **A — Yes, mandatory. Each business must have its own isolated knowledge base and organisational memory.** |

Amelio Business's confirmed MVP function scope:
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

The complete business management interface is the intended interaction direction. It should not be interpreted as a decision to build every underlying business system from scratch in the first release. The exact modules, integrations, data model, permissions and execution boundaries still require definition.

## 4. Remaining survey questions

All questions below are open. Options are prompts for discussion, not approved requirements.

### Part C — Business operations (continued)

**C4. Should Amelio Business understand individual businesses? — CONFIRMED: D**
Amelio Business should support all of the following:
- General business knowledge.
- Business-specific information supplied by users.
- Persistent organisational knowledge and memory.

**Subscription condition:** The available depth, capacity, features or usage limits for business-specific knowledge and persistent organisational memory will depend on the user's subscription plan. Subscription tiers must not weaken essential privacy, security, or organisation-isolation protections.

**C5. Should Amelio Business execute business operations? — CONFIRMED: D**

Amelio Business should support autonomous execution within authorised boundaries. Its autonomy must remain constrained by:
- Explicit permissions granted by the business and its authorised administrators.
- Role-based access and the authority of the employee or user initiating a task.
- Configurable approval requirements for sensitive, high-impact or otherwise restricted operations.
- Risk-aware execution controls, with clear records of actions and outcomes.
- The business's data-isolation, privacy and security policies.

This decision establishes the intended autonomy direction. It does not authorise unrestricted execution or remove the need to define detailed permission, approval, audit and recovery mechanisms.

**C6. How should employees interact with Amelio? — CONFIRMED: C**

Amelio Business should support role-based access for employees. Access to business information, assistant capabilities, tools and operational actions should be governed by each employee's assigned role and permissions.

The detailed role structure, permission matrix, administrator controls and account/workspace implementation remain to be specified. This decision confirms role-based access; it does not by itself settle every aspect of the multi-user interface or account architecture.

**C7. Should each business have an isolated knowledge base and memory? — CONFIRMED: A**

Every business must have its own isolated knowledge base and organisational memory. Business-specific documents, records, learned context and persistent organisational information must remain separated from those of every other business. One organisation's knowledge must never be exposed to another organisation through retrieval, memory, tools, model context or administrative interfaces.

This isolation is mandatory and must not depend on subscription tier. Subscription plans may change capacity or available features, but must not weaken the separation or security of business data.

### Part D — Shared intelligence

**D1. How should Amelio Personal and Amelio Business use AI models? — CONFIRMED: C**

Amelio Personal and Amelio Business should use a shared foundation model with different assistant-specific configurations. The shared model provides a common intelligence foundation, while each profile applies its own system instructions, communication style, memory and knowledge boundaries, tools, permissions and workflows. Personal and business data must remain isolated even when both profiles use the same underlying model.

This decision does not require the two profiles to use identical model settings forever. Separate model variants or task-specific model routing may be considered later if research, performance, safety or operational evidence justifies them.

**D2. Should Amelio support multiple models?**

**D2. Should Amelio support multiple models? — CONFIRMED: D**

Amelio should use a flexible, multi-provider model architecture. It should be designed to integrate and coordinate multiple AI models from different providers, while retaining the ability to use Jamilsoft-developed models such as Amelio's own model.

The architecture should avoid unnecessary dependence on a single model provider. Model selection, integration and routing policies should account for task suitability, capability, quality, latency, cost, availability, privacy, security and operational requirements. Provider integrations and model choices must remain subject to data-protection rules and the applicable Personal or Business permissions.

This decision establishes architectural flexibility; it does not require every provider or model to be integrated into the MVP. Initial integrations and routing behaviour remain to be determined through research and implementation planning.

**D3. What should happen when the primary model cannot handle a task?**
- A. Admit its limitation.
- B. Try another available model.
- C. Use specialised tools.
- D. Combine model switching, tools and transparent limitation reporting.

**D4. Should Amelio use external knowledge retrieval?**
- A. No.
- B. Curated knowledge.
- C. User-uploaded documents.
- D. Both curated and user-provided knowledge.

**D5. Should Amelio support internet search?**
- A. No.
- B. Current-information search.
- C. Research and source verification.
- D. Search with source citations and research capabilities.

**D6. Which memory architecture should be investigated?**
- A. Conversation history only.
- B. Structured database memory.
- C. Vector-based semantic memory.
- D. Hybrid structured, semantic and conversational memory.

### Part E — AI agents and automation

**E1. Should Amelio have an internal AI agent system?**
- A. From the MVP.
- B. After conversational functionality.
- C. Gradually, starting with simple tools.

**E2. Which tasks should Amelio be able to execute?**
- A. File operations.
- B. Document creation.
- C. Data analysis.
- D. Internet research.
- E. Email operations.
- F. Calendar management.
- G. Software development tasks.
- H. Business workflow execution.
- I. External application integrations.

**E3. What execution policy should apply?**
- A. Every action requires approval.
- B. Low-risk actions may execute automatically.
- C. Users configure approval requirements.
- D. Permissions depend on risk and user authority.

**E4. Should Amelio explain its plan before executing complex tasks?**
- A. Always.
- B. Only for sensitive or high-risk tasks.
- C. According to user preferences.

### Part F — Application and user experience

**F1. Which platforms should the MVP support?**
- A. Web application.
- B. Android application.
- C. Desktop application.
- D. API access.
- E. Web first, then mobile and desktop.
- F. Multiple platforms from the beginning.

**F2. How should users access Amelio?**
- A. Free account.
- B. Paid subscription.
- C. Free and paid plans.
- D. Business licensing and individual subscriptions.

**F3. Should Personal and Business have separate interfaces?**
- A. One interface with different modes.
- B. Separate interfaces with a shared identity.
- C. One interface that adapts to the assistant context.

**F4. Should users be able to upload files?**
- A. No.
- B. Images and documents.
- C. Documents, images, audio and other supported files.
- D. Multimodal input as capabilities become available.

### Part G — Data, privacy and security

**G1. Where should user memories and conversations be stored?**
- A. Locally on the user's device.
- B. In a central cloud database.
- C. Hybrid local/cloud architecture.
- D. Different arrangements depending on deployment.

**G2. Should Personal and Business data be strictly isolated?**
- A. Yes, always.
- B. Yes, with configurable sharing between authorised users.
- C. Only where necessary.

**G3. Should business administrators control employee access?**
- A. Yes.
- B. No.
- C. Only for certain business plans.

**G4. Should Amelio maintain activity records?**
- A. No.
- B. Basic usage records.
- C. Detailed activity and execution audit logs.
- D. Configurable audit logging.

**G5. Should users be able to export and delete their data?**
- A. Both.
- B. Export only.
- C. Delete only.
- D. Neither.

### Part H — Model development and research

**H1. What should be the initial role of Qwen3.5-0.8B?**
- A. Main production model for the MVP.
- B. Research and learning model.
- C. Experimental model for evaluating training methods.
- D. Initial baseline before selecting more capable models.

**H2. How should Amelio's intelligence be developed?**
- A. Fine-tuning existing models.
- B. Retrieval-augmented generation (RAG).
- C. Tool and agent integration.
- D. Training specialised models.
- E. A combination of these approaches.

**H3. Should Amelio eventually have its own specialised models?**
- A. Yes.
- B. No, use existing models.
- C. Research both options before deciding.

**H4. Which development approach should be prioritised?**
- A. Model training first.
- B. Application development first.
- C. Backend architecture first.
- D. Incremental development and testing of each layer.

**H5. How should experiments be organised across Kaggle and Colab?**
- A. Kaggle only.
- B. Google Colab only.
- C. Both, selecting the environment per experiment according to available resources and compatibility.

### Part I — Commercial and operational strategy

**I1. How should Amelio generate revenue?**
- A. Individual subscriptions.
- B. Business subscriptions.
- C. API usage charges.
- D. Enterprise licensing.
- E. A combination.

**I2. Should Personal and Business have different pricing?**
- A. Yes.
- B. No.
- C. Different tiers within one pricing structure.

**I3. Should Amelio support third-party integrations?**
- A. Only Jamilsoft products.
- B. Selected external applications.
- C. Open integrations with supported external services.

**I4. How should the MVP initially be released?**
- A. Internal testing.
- B. Private beta.
- C. Public free release.
- D. Commercial launch.

### Part J — Development execution

**J1. Which component should be developed first?**
- A. Core AI intelligence.
- B. Amelio Personal.
- C. Amelio Business.
- D. Shared backend and architecture.
- E. Research and model evaluation.

**J2. How should development be organised?**
- A. One integrated codebase.
- B. Separate repositories for Personal and Business.
- C. Shared core with separate assistant modules.
- D. Independent services connected through APIs.

**J3. Should Amelio have a modular architecture for future assistant profiles?**
- A. Yes.
- B. No.
- C. Only if necessary.

**J4. What should count as a successful MVP?**
- A. A functioning conversational assistant.
- B. Personal and Business assistants with separate contexts.
- C. Both assistants with memory, knowledge retrieval and basic tools.
- D. Both assistants with operational workflows, permissions and a usable application.

**J5. What should be the development priority?**
- A. Functionality over appearance.
- B. User experience over advanced intelligence.
- C. Balanced functionality, intelligence and user experience.

## 5. Preliminary architecture to validate

The diagram below expresses the confirmed direction at a conceptual level. It is not an implemented architecture.

```text
                    AMELIO IDENTITY
                           |
                AMELIO MODEL / AI CORE
                           |
                 ASSISTANT PROFILE LAYER
                      /          \
                     /            \
            AMELIO PERSONAL    AMELIO BUSINESS
                  |                  |
          Personal memory     Organisation memory
          Personal tools      Business tools
          User permissions    Roles and permissions
          Personal interface Business management interface
                     \            /
                      \          /
                Shared services and APIs
                           |
             Model, retrieval, agents, tools
```

## 6. Survey governance

- Only answers explicitly confirmed by the project owner become confirmed requirements.
- Recommendations from the assistant remain recommendations until accepted.
- Unanswered questions remain open; do not silently fill them in.
- Changes to a confirmed answer should be recorded as a decision update.
- Distinguish MVP requirements from later roadmap capabilities.
- Distinguish model capabilities from application, integration and infrastructure capabilities.
- Do not claim implementation, model training, benchmarks or production readiness without verifiable evidence.

## 7. Next survey item

Continue with **D3 — What should happen when the primary model cannot handle a task?**


## 8. Model-development decision amendment — 2026-12-29

The project owner has changed the model-development direction. The following decisions are now confirmed and supersede the earlier Qwen-derived model direction and the unanswered model-development options in Part H where they conflict:

| Area | Latest confirmed decision |
|---|---|
| Model origin | Train Amelio Model from scratch; do not use a pretrained checkpoint as starting weights |
| Implementation | JavaScript, TensorFlow.js, Node.js |
| Architecture strategy | Start with a small language model, then progressively develop an Amelio Transformer |
| Training workflow | Hybrid: local development/testing and Google Colab for compute-heavy training |
| Deployment target | Minimum-resource shared hosting |
| Initial resource benchmark | 512 MB RAM, 1 CPU core, CPU-only |
| Hosting responsibility | Inference only; training remains in development/training environments |

The exact version 0.1 architecture, parameter budget, initial corpus, text representation/tokenizer, evaluation thresholds, and hosting provider remain open. These must be discussed and confirmed before implementation.

The authoritative technical plan is [10-from-scratch-model-plan.md](10-from-scratch-model-plan.md). Earlier Qwen-based answers are retained as historical context but must not be used as the current model plan.


## 8. Model architecture progression — CONFIRMED 2026-12-29

The project owner approved the sequence **Bigram language model → Simple RNN → LSTM → Amelio Transformer**. This replaces the previously open initial-architecture choice. Each stage is to be built and evaluated in order, one version at a time. Exact release-number mapping and version 0.1 details remain open. The authoritative sequence is documented in [10-from-scratch-model-plan.md](10-from-scratch-model-plan.md).


## 9. Version 0.1 text representation — CONFIRMED 2026-12-29

The first Bigram language-model baseline will use **character-level prediction**. This keeps the initial vocabulary and training pipeline simple and avoids introducing tokenizer complexity before the baseline is validated. Token/subword representations remain a later research option; this decision applies to the first Bigram stage only.

See [10-from-scratch-model-plan.md](10-from-scratch-model-plan.md) for the technical rationale and implementation notes.


## 10. Version 0.1 training corpus — RECOMMENDED BASELINE 2026-12-29

The recommended first training corpus is a small, curated English-language collection of public-domain texts whose reuse status is checked before use. Begin with roughly 1–5 MB of cleaned plain text, document every source and its rights assessment, exclude private or unclear-rights material, and reserve whole documents for validation/testing. The first experiment is English-only to keep the baseline manageable; this does not limit Amelio's eventual language coverage.

See [10-from-scratch-model-plan.md](10-from-scratch-model-plan.md) for corpus preparation and evaluation-split requirements.
