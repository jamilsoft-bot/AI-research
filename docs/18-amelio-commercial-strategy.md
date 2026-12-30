# Amelio Commercial Strategy

**Status:** Commercial direction confirmed; detailed packaging and pricing remain open  
**Owner:** Jamilsoft Technologies  
**Last updated:** 2026-12-30

## 1. Commercial direction

Amelio is a commercial product developed and owned by Jamilsoft Technologies.

**Confirmed distribution model: C — both a centrally operated online service and separately licensed installable deployments.**

This means Amelio will be designed for two complementary delivery channels:

1. **Amelio Cloud:** Jamilsoft operates the hosted service. Individuals and organisations create accounts and access Amelio over the internet.
2. **Amelio Deployments:** Eligible customers license Amelio software for installation and operation on infrastructure they control, subject to the applicable edition, license, support terms, and technical requirements.

The two channels share Amelio's product identity and, where technically appropriate, common model and application components. They are not assumed to have identical features, operating costs, update mechanisms, or pricing.

## 2. Product offerings

### Amelio Personal
For individuals, including students, learners, and professionals. Intended capabilities include conversation, learning, research, writing, programming assistance, planning, personal productivity, and user-controlled memory.

### Amelio Business
For startups, SMEs, and other organisations. Intended capabilities include business knowledge, organisational memory, research, reporting, communication, workflow assistance, and authorised business operations.

Personal and Business are product offerings under the Amelio identity, not separate brands. Business tenants must have strictly isolated data, memory, knowledge, tools, and access controls.

## 3. Revenue channels

The following channels are approved as commercial directions, not all as launch commitments:

- Individual subscriptions for Amelio Personal.
- Organisation subscriptions for Amelio Business.
- Metered or plan-based API access.
- Enterprise agreements and support.
- Separately licensed customer-managed deployments.
- Optional implementation, migration, training, and support services where commercially appropriate.

No prices, currency commitments, billing provider, or launch tiers are approved by this document.

## 4. Packaging principles

Potential plan names and feature boundaries must be validated before publication. The product may use free and paid individual access, and multiple business/enterprise packages.

Plan design should consider:
- Included usage and fair-use limits.
- Access to internal Amelio models and external provider-backed capabilities.
- Memory and knowledge capacity.
- File and tool capabilities.
- Number of users, seats, and organisations.
- Automation and integration limits.
- Support and service commitments.
- Deployment type and update/support entitlement.

Subscription tiers may change capacity and feature access. They must never weaken security, privacy, tenant isolation, or essential user data controls.

## 5. Cloud and customer-managed deployment

### Amelio Cloud
Jamilsoft operates the application, infrastructure, updates, model routing, and service monitoring. Jamilsoft is responsible for defining availability, backup, retention, incident response, and support commitments before a public commercial launch.

### Customer-managed deployment
The customer installs and operates an eligible Amelio distribution on infrastructure they control. The license must define permitted users, environments, production instances, updates, support, model/artifact rights, telemetry choices, and restrictions.

A customer-managed deployment must not silently depend on Jamilsoft-hosted services. Any optional cloud dependency, external provider connection, license validation, update check, or telemetry must be documented and configurable in accordance with the license and privacy terms.

Not every feature is guaranteed to work offline or in every customer environment. Compatibility must be tested and published per release.

## 6. Cost and unit-economics discipline

Before setting prices, measure:
- Hosting and storage per active user/organisation.
- Internal inference CPU, memory, latency, and concurrency.
- External provider requests, tokens, and actual charges.
- Queueing, retries, monitoring, and backup costs.
- Payment processing, taxes, refunds, and chargebacks.
- Customer support and deployment assistance.
- Software maintenance and security costs.

Use plan limits, usage visibility, alerts, and spending controls to avoid unbounded provider or infrastructure costs. Do not promise unlimited usage until the economics and capacity are demonstrated.

## 7. Trust, privacy, and security requirements

Commercial readiness requires:
- Clear terms of service, privacy notice, and acceptable-use policy.
- Explicit disclosure when requests are sent to external AI providers.
- Data minimisation and retention controls.
- User access, export, and deletion workflows.
- Secure authentication, credential storage, and access control.
- Tenant isolation and role-based permissions for Business.
- Audit trails for sensitive business actions.
- Approval controls for high-impact or irreversible actions.
- Backup, restore, incident response, and vulnerability management.
- Licensing and dataset/model-artifact provenance records.

Do not train shared model weights on private customer conversations or business documents by default. Any future data contribution or training programme requires separate, informed opt-in and a documented data-governance process.

## 8. Release strategy

Recommended progression:
1. Internal engineering validation.
2. Private alpha with controlled test data.
3. Private beta with invited individual and business users.
4. Limited commercial availability after security, support, privacy, and cost reviews.
5. Broader launch after reliability and unit economics are demonstrated.

A trained Bigram baseline is a model-development milestone, not a commercially capable assistant. Product claims must describe verified application and model capabilities accurately.

## 9. Decisions still required

The following remain open and must not be silently assumed:
- Initial launch market and customer segment.
- Free-plan availability and exact subscription tiers.
- Prices, billing currency, billing provider, tax handling, and refund policy.
- API pricing and rate limits.
- Which editions/features are available for customer-managed installation.
- Supported operating systems, server requirements, and deployment packaging.
- License model, permitted instance/user counts, and update/support terms.
- Whether customer-managed deployments may use external AI providers.
- Support hours, service levels, backup, and data-retention commitments.
- Legal review and applicable regulatory obligations for target markets.

## 10. Ownership

Amelio is a Jamilsoft Technologies product. Commercial operation, licensing, distribution, and customer support are governed by Jamilsoft Technologies. This does not imply that every third-party dependency, dataset, or external model is owned by Jamilsoft; their licenses and terms must be respected.


## Confirmed platform and identity clarification (2026-12-30)

JamilX is the primary backend/platform for Amelio, and JamilX Core itself will use Amelio. Amelio Cloud is the central SaaS application implemented at `Apps/Amelio` on JamilX. Desktop and other installable clients authenticate through the central JamilX-powered Amelio Cloud platform, even when they provide local inference. Local inference does not establish a separate identity authority. The central authentication protocol, device registration, token lifecycle, and offline grace behaviour remain open technical decisions. This clarification supersedes any earlier wording that could be read as allowing an installable deployment to establish an independent identity authority. See [docs/20-amelio-naming-and-system-boundaries.md](20-amelio-naming-and-system-boundaries.md).


## External provider cost management (2026-12-30)

Amelio must account for charges incurred when it calls external model/API providers, including (but not limited to) Google Gemini and OpenAI. These costs are separate from Amelio Model training/inference and JamilX hosting costs. The gateway and commercial platform should support a provider cost ledger with provider, model, endpoint/service, request ID, tenant/user, timestamp, usage quantities (such as input/output tokens, cached tokens, images/audio or request units where applicable), applicable rate-card version, currency, estimated charge, confirmed charge when available, and request outcome. Do not assume every provider exposes the same usage fields or billing precision.

Cost controls should include per-user and per-organisation budgets, plan allowances, usage quotas, configurable provider/model permissions, spending alerts, hard or soft limits, rate limits, concurrency limits, and administrator controls. Before routing a request, estimate its likely cost when feasible and apply the relevant policy. Afterward, reconcile estimates against provider usage/billing data where available. Record retries and failures accurately because some providers may charge for unsuccessful or repeated requests.

Routing should consider task quality, privacy, availability, latency, quota headroom, and total expected cost—not model quality alone. Amelio should prefer its own model when it is suitable and economical, while allowing authorized external models when needed. Never describe external provider use as free merely because the user does not see a separate provider invoice. Do not evade provider quotas or terms through key/account rotation. Provider prices and billing rules change; keep rate cards configurable and timestamped rather than hard-coding prices into model or agent logic.

The commercial model must decide how external provider costs are funded: included allowances, metered customer usage, plan limits, prepaid credits, enterprise arrangements, or a combination. Exact prices, markups, currencies, billing provider, and customer-facing charging policy remain undecided. Clearly disclose when user data is sent to an external provider and enforce data-sharing preferences before the request is made.