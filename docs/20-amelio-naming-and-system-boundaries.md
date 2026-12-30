# Amelio Naming and System Boundaries

**Status:** Confirmed terminology and architecture baseline  
**Owner:** Jamilsoft Technologies  
**Last updated:** 2026-12-30

## 1. Purpose

This document establishes names for Amelio functions so that the model, platform, inference implementations, cloud application, and installable clients are not confused. These names describe responsibilities; they do not automatically imply separate repositories, services, products, or deployable packages.

## 2. Canonical terminology

| Term | Meaning | Boundary |
|---|---|---|
| **Amelio** | The overall AI technology, ecosystem, and product identity. | Umbrella identity; not one specific process or executable. |
| **Amelio Model** | Neural model, learned parameters, vocabulary/tokenizer metadata, configuration, and versioned artifacts. | Model intelligence; independent of JamilX. |
| **Amelio Runtime** | Software that loads and executes an Amelio Model, including inference and generation. | Functional name, not necessarily a standalone product. |
| **JamilX** | The primary backend and application platform used to build and operate Amelio. | Platform foundation. |
| **JamilX Core** | JamilX core infrastructure and backend. It will itself use Amelio capabilities. | Must not contain model-specific inference implementation. |
| **Amelio Inference** | A concrete runtime implementation that executes an Amelio Model. | Delivered as a JamilX script or App, not as part of JamilX Core. |
| **Amelio Cloud** | The centrally operated Amelio SaaS platform, implemented as a JamilX application at `Apps/Amelio`. | Central user-facing and account platform. |
| **Amelio API** | Programmatic access to Amelio Cloud capabilities. | Governed by the cloud backend; not a separate identity authority. |
| **Amelio Desktop** | Desktop client/application for accessing Amelio. | Authenticates with Amelio Cloud; may support local inference. |
| **Amelio Agents** | Configured AI agents with defined roles, instructions, tools, permissions, and execution boundaries. | Application/platform capabilities, not model weights. |
| **Amelio Plugins** | Extensions exposing external services or capabilities through defined interfaces. | Must be permissioned, validated, and mediated by the platform. |

These are functional/product terms. Their exact packaging and release boundaries may be refined without changing the core architecture.

## 3. System relationships

```text
                    AMELIO ECOSYSTEM
                           |
           +---------------+----------------+
           |                                |
     AMELIO MODEL                     JAMILX PLATFORM
   (model intelligence)                     |
           |                          +------+-------+
           |                          |              |
           |                      JAMILX CORE    Apps/Amelio
           |                          |          (Amelio Cloud)
           +---- Amelio Inference ----+--------------+
                 (JamilX script/App)                 |
                                           Central identity/auth
                                                    |
                              +---------------------+------------------+
                              |                     |                  |
                           Web client          Desktop client      Other clients
                                                    |
                                           Optional local inference
```

This is a responsibility map, not a claim that all components are already implemented or that every request follows one fixed synchronous path.

## 4. Confirmed architectural rules

1. **Amelio Model is independent of JamilX.** It must not require JamilX to be trained, versioned, evaluated, or executed by a compatible runtime.
2. **JamilX is Amelio’s primary backend/platform.** This is not merely an optional integration.
3. **JamilX Core will use Amelio.** Core consumes Amelio capabilities but must not absorb model-specific inference code.
4. **Inference is outside JamilX Core.** Implement it as a JamilX script or JamilX App with a stable contract.
5. **Amelio Cloud is a JamilX App.** Its application location is `Apps/Amelio`, following the JamilX application pattern used by KamalERP.
6. **Central identity is authoritative.** Amelio Cloud, desktop software, and other installable clients authenticate through the central JamilX-powered Amelio Cloud platform.
7. **Local inference is optional and separate.** An installable client may execute a compatible model locally, but it still uses central cloud authentication and the centralized services required by its entitlement and operating mode.
8. **Cloud SaaS and installable applications share one Amelio identity.** Capabilities, local execution, licensing, and offline behaviour may differ, but account identity is centralized.
9. **Agents and plugins are platform capabilities.** They use controlled interfaces, scoped credentials, explicit permissions, and audit/approval rules where appropriate.
10. **Training hardware does not dictate production hardware.** GPU + CPU may accelerate training; CPU-only inference remains a deployment target where model size and measured resource use permit it.

## 5. Authentication and centralization

The central JamilX-powered Amelio Cloud platform is the authority for user and organisation identity and authentication across Amelio clients and installable applications.

The architecture must distinguish user/organisation identity, authentication, authorization, product entitlement and license status, device/client registration and revocation, session/token lifecycle, and local model/runtime availability.

A desktop or other installable application may perform local inference, but it must authenticate to the central platform. The cloud platform determines access to cloud services, model downloads, agent/plugin capabilities, and licensed features, and may issue appropriately scoped credentials or tokens.

The exact token protocol, device enrollment flow, refresh/revocation mechanism, offline grace rules, and behaviour during cloud outages remain open technical decisions. Do not assume a customer-managed installation can establish an independent identity authority; any supported customer-managed mode must preserve central authentication unless the owner explicitly changes this decision.

## 6. Inference and model boundaries

Amelio Model is the source of model intelligence. Amelio Inference is the implementation that loads and executes a compatible artifact.

Inference implementations may vary by environment (for example PHP, JavaScript/Node.js, or a desktop-native runtime), but each must implement the documented model contract and pass shared test vectors. The first PHP proof of concept remains a runtime experiment, not a change to the model training stack.

No inference implementation should be placed inside JamilX Core merely for convenience. JamilX Core should call a stable interface exposed by the relevant script or App.

## 7. Agents, plugins, and tools

- An **agent** is an execution identity/configuration with a purpose, instructions, context, tools, limits, and permissions.
- A **plugin** is an extension that makes a service or capability available through a defined contract.
- A **tool/action** is an individual operation an agent or user may invoke, subject to authorization.

The platform must validate plugin identity and declared capabilities, scope credentials, enforce user/organisation permissions server-side, constrain inputs and outputs, and record sensitive actions. A plugin must not gain permissions merely because an agent requests it. Agent autonomy remains bounded by user consent, policy, quotas, and approval requirements.

## 8. Open decisions

- Exact JamilX script/App API and invocation contract for inference.
- Whether one or multiple inference implementations are required for the first release.
- Exact placement and internal module structure of `Apps/Amelio`.
- Central authentication protocol, token format, device enrollment, revocation, and offline grace policy.
- Local model download, encryption, integrity verification, and update mechanism.
- Customer-managed deployment licensing and interoperability with mandatory central authentication.
- Agent lifecycle, scheduling, memory isolation, tool permissions, and approval policy.
- Plugin manifest, discovery, installation, update, sandboxing, permission, and review model.
- Which functions are available on shared hosting versus a more capable cloud deployment.

Do not silently resolve these open decisions by inventing extra products or services. Preserve the agreed boundaries and seek a decision when a detail materially affects architecture.

## 9. Change control

This document is the terminology reference for the Amelio research repository. If another document uses “Amelio backend” ambiguously, interpret it according to these definitions and update the conflicting document when next touched. New names should be introduced only when they distinguish a real responsibility or product boundary.

## External provider economics (2026-12-30)

External provider API calls can incur variable charges. The Amelio provider gateway and central Amelio Cloud platform must account for these costs separately from Amelio Model execution and JamilX infrastructure. Cost accounting should support provider/model-specific usage units, configurable versioned rate cards, request-level usage records, estimated and reconciled charges, per-user and per-organisation budgets, plan allowances, spending alerts, quotas, hard/soft limits, and cost-aware routing. Provider examples include Google Gemini and OpenAI, but the design must remain provider-neutral. Provider prices and metering rules change, and may include tokens, cached input, images, audio, or other units; do not hard-code a single pricing assumption. Exact customer-facing billing, markup, currency, and allowance decisions remain open.