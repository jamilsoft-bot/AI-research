# Amelio Platform Architecture

**Status:** Initial architecture baseline  
**Owner:** Jamilsoft Technologies  
**Last updated:** 2026-12-30

## 1. Purpose

Define a single-repository platform architecture that can support Amelio's research, local development, first PHP inference proof of concept, hosted service, and future customer-managed deployments.

The architecture separates model intelligence, inference runtimes, application services, interfaces, and commercial controls. It is a staged design; the full structure is not claimed to be implemented.

## 2. Confirmed development environment

- The working Git repository is maintained in a folder on the developer's desktop.
- The first local web application environment uses PHP served by Apache from the existing XAMPP installation at `C:/xampp`.
- The repository remains the source of truth. The project should not need to be copied into `C:/xampp/htdocs` merely to run locally.
- The first PHP inference work is a proof of concept for the approved small Bigram model.
- Training remains JavaScript with TensorFlow.js in Node.js. PHP is not replacing the training stack.
- Google Colab remains available for compute-heavy training experiments.

The exact Apache virtual-host or alias configuration is a local environment setup detail and should be documented without embedding machine-specific absolute paths in portable application code.

## 3. Architectural layers

### Model layer
Contains architecture definitions, vocabulary/tokenizer metadata, learned parameters, model version information, and portable artifacts. Model artifacts must be versioned and have integrity hashes.

### Inference runtime layer
Loads a compatible model artifact and implements the model's forward pass and generation rules. The first target is a PHP Bigram inference proof of concept. JavaScript/Node.js remains the training implementation and may also provide inference on suitable platforms.

Different runtimes must follow the same documented inference contract and shared test vectors. Reading the same file is not sufficient to establish compatibility; calculations and generation semantics must also match within defined tolerances.

### Application/backend layer
Provides authentication, conversations, assistant profiles, orchestration, memory access, retrieval, tools, permissions, usage accounting, and API endpoints. It calls inference through a stable internal interface rather than embedding model-specific calculations throughout application code.

### Provider gateway
Mediates optional external AI providers. Client applications must never contain provider secrets or call providers directly. The gateway enforces provider-specific quotas, scheduling, bounded retries, cost controls, privacy policy, and transparent fallback behaviour. It is a logical service boundary and does not initially require a separate microservice.

### Interface layer
Provides the management dashboard and user-facing web interface first, with API, desktop, and mobile clients as later targets. Client interfaces communicate with the Amelio backend; they do not access private model/provider credentials directly.

### Commercial and administration layer
Manages plans, subscriptions, entitlements, licensing, usage, deployment registration where applicable, administration, monitoring, and support operations. Billing and license enforcement must be implemented server-side and must not rely only on client-side checks.

## 4. Logical request flow

```text
Web / Desktop / Mobile / API
             |
       Amelio Backend
             |
       Authentication
             |
        Orchestrator
         /        \
        /          \
 Amelio Runtime   Provider Gateway
      |                 |
 Model Artifact    Provider Adapters
      |                 |
      +------ Response--+
             |
      Memory / Tools / Retrieval
             |
       Policy & Permissions
             |
          Response
```

The orchestrator chooses an appropriate available capability based on task suitability, quality, latency, cost, privacy, permissions, and availability. It must report limitations honestly rather than implying that a small internal model is equivalent to a stronger external model.

## 5. Repository organisation

The existing repository map is small and must be evolved incrementally. The following is a target organisation, not a request to move or rename existing files immediately:

```text
AI-research/
├── README.md
├── docs/
│   ├── research and model specifications
│   ├── commercial strategy
│   └── platform architecture
├── src/
│   ├── model/
│   ├── training/
│   ├── inference-contract/
│   └── shared/
├── app/
│   ├── public/
│   ├── backend/
│   ├── dashboard/
│   └── modules/
├── runtimes/
│   ├── php/
│   └── javascript/
├── integrations/
│   └── providers/
├── data/
│   └── corpora/
├── artifacts/
├── scripts/
├── tests/
└── deployment/
    ├── local-xampp/
    ├── hosted/
    └── customer-managed/
```

Keep the current working v0.1 paths intact unless a separately reviewed migration is approved. Do not create empty folders solely to make the tree look complete.

## 6. Local XAMPP integration

Use an Apache virtual host or alias whose document root points to the repository's designated public web directory. Keep application source, training data, model artifacts, logs, secrets, and configuration outside the publicly served directory wherever practical.

Requirements:
- Do not expose `.env`, configuration secrets, source datasets, training checkpoints, logs, or private customer data through Apache.
- Keep writable runtime storage separate from public assets.
- Use environment-specific configuration; never commit API keys or passwords.
- Use a stable base URL and URL-generation mechanism rather than hard-coded machine paths.
- Keep PHP application code compatible with the actual PHP version installed in XAMPP.
- Record the required PHP extensions and Apache configuration.
- Protect administrative routes with authentication and authorization.

## 7. Commercial deployment modes

### Central hosted service
Jamilsoft operates the application and infrastructure. Tenant-aware services isolate each user's Personal data and each Business organisation's records, memories, knowledge, tools, and permissions.

### Customer-managed installation
A licensed customer operates an eligible deployment on its own infrastructure. Installation, updates, backups, external-provider connections, license checks, telemetry, and support must follow explicit deployment documentation and license terms.

The two modes should share application components where practical but use deployment-specific configuration and operational controls. Do not assume that shared hosting supports persistent workers, Node.js services, native ML bindings, or unrestricted background processing.

## 8. Security boundaries

- Authentication and authorization are enforced by the backend.
- Business tenant isolation is mandatory across database queries, retrieval, memory, files, caches, logs, tools, and administrative interfaces.
- Provider API keys remain server-side and are encrypted or otherwise securely managed.
- Sensitive actions require policy-based approval and audit records.
- User data must not enter shared training datasets by default.
- Model outputs are untrusted input; validate and constrain tool arguments and file operations.
- Customer-managed deployments must be able to understand and configure outbound network connections.
- Secrets, personal data, and private documents must not be committed to Git.

## 9. Performance and deployment validation

For every inference runtime and deployment target, measure:
- Model artifact size and integrity.
- Cold-start and model-load time.
- Peak memory and CPU use.
- Single-request latency and throughput.
- Concurrent-request behaviour.
- Request timeout and failure handling.
- Numerical parity against shared inference test vectors.

The 512 MB RAM / one CPU / CPU-only shared-hosting figure remains an engineering benchmark, not a compatibility guarantee. PHP Bigram proof-of-concept success does not establish that RNN, LSTM, or Transformer inference will fit the same environment.

## 10. Implementation sequence

1. Verify the existing v0.1 Node.js tests and local training workflow.
2. Freeze the v0.1 model artifact and inference contract after validation.
3. Implement PHP Bigram inference against the portable artifact.
4. Test PHP outputs against shared reference vectors.
5. Establish the minimal local PHP application bootstrap and protected management dashboard.
6. Add authentication and isolated Personal/Business profile boundaries.
7. Implement the backend orchestration and provider gateway in a deployment-compatible way.
8. Add usage accounting, plans, subscription entitlements, and licensing.
9. Prepare hosted and customer-managed deployment packaging separately.
10. Expand model architectures and platform clients only through versioned, tested milestones.

## 11. Explicit non-goals for the first PHP proof of concept

The first PHP inference milestone does not include:
- Training the model in PHP.
- Implementing RNN, LSTM, or Transformer inference.
- Claiming conversational intelligence or production-grade assistant quality.
- Building all subscription, billing, licensing, or enterprise modules.
- Assuming the shared host can run persistent Node.js workers.
- Exposing the model artifact or private data through the public web root.

## 12. Open technical decisions

- Exact XAMPP PHP version and enabled extensions.
- Apache virtual-host/alias setup on the developer's machine.
- Database choice and schema for the first application milestone.
- Model artifact format and compatibility version beyond the current JSON Bigram artifact.
- PHP numerical implementation and parity tolerances.
- Authentication/session strategy and account model.
- Hosted infrastructure and supported customer-managed operating systems.
- Packaging, update, backup, and license-validation mechanism.
- Whether any customer-managed edition includes local inference or requires optional cloud services.


## 15. Confirmed JamilX relationship and canonical naming (2026-12-30)

The following decisions are authoritative and supersede any ambiguous descriptions in earlier sections:

- JamilX is the primary backend and platform for Amelio. JamilX Core itself will use Amelio.
- Amelio Model remains independent of JamilX.
- Inference is a separate JamilX script or App, not part of JamilX Core.
- Amelio Cloud is the central SaaS JamilX App at `Apps/Amelio`.
- Desktop and other installable clients authenticate through the central JamilX-powered Amelio Cloud platform. They may additionally provide local inference where supported.
- Amelio Agents and Amelio Plugins are application/platform capabilities, not neural model components.

The central cloud platform is the identity and authentication authority. The exact token protocol, device registration, revocation, and offline grace rules remain open. See [docs/20-amelio-naming-and-system-boundaries.md](20-amelio-naming-and-system-boundaries.md) for canonical terminology and boundaries.


## Provider economics and cost controls (2026-12-30)

External model/API calls (for example Google Gemini, OpenAI, and other approved providers) can create variable costs for Amelio/Jamilsoft. These costs must be considered independently from Amelio Model training and inference costs and from JamilX hosting costs. The provider gateway should expose usage and cost metadata to Amelio Cloud so routing, quotas, subscriptions, and billing can account for provider charges.

At minimum, design for configurable, versioned provider rate cards; per-request usage records; estimated and reconciled costs; per-user and per-organisation budgets; plan allowances and quotas; spending alerts and hard/soft limits; provider/model allowlists; and cost-aware routing. Pricing and usage units differ by provider and can change, so the implementation must not assume all providers charge only per text token or publish identical billing data. Retries and unsuccessful requests must be recorded because they may still incur charges. Exact customer billing treatment and pricing remain open.