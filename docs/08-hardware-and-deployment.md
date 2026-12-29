# 8. Hardware and Deployment Constraints

## 8.1 Confirmed local hardware reference

The local hardware reference for this research is:

- System RAM: 4 GB.
- GPU memory: 1 GB.

These values describe the local machine context supplied for planning. They are not a benchmark and do not establish that full training or inference will fit locally.

## 8.2 Environment responsibilities

| Environment | Intended responsibility |
|---|---|
| Kaggle | Model loading, dataset experiments, fine-tuning, and evaluation, depending on available session resources |
| Google Colab | Model loading, dataset experiments, fine-tuning, and evaluation, depending on available session resources |
| Hugging Face | Model hosting and deployment target for approved artifacts |
| GitHub | Documentation, notebooks, configuration examples, and experiment records |
| Local machine | Lightweight inspection and experiments only when resource limits permit |

## 8.3 Local hardware expectations

A 0.8B model can still require substantial memory depending on precision, context length, runtime overhead, and inference implementation. The local GPU reference of 1 GB is especially constrained.

Do not assume that a model will fit simply because its parameter count is below one billion. Measure actual memory use. Quantization can reduce memory requirements but introduces compatibility and quality trade-offs.

## 8.4 Hugging Face publishing boundary

Before publishing any model or dataset:

- Confirm the source model license and derivative-work requirements.
- Confirm dataset rights and permissions.
- Remove private user data and secrets.
- Decide whether the repository should be public or private.
- Include a model card describing intended use and limitations.
- Identify the exact base model and training method.
- Include evaluation results only when actually measured.
- Avoid implying that a research checkpoint is production-ready.

## 8.5 Deployment concept

The assistant identity is **Amelio**, developed by Jamilsoft Technologies. Amelio presents the same name and identity in both Personal and Public contexts. The deployment research target is Hugging Face. The exact hosting mechanism—such as a model repository, inference endpoint, or application space—should be selected after testing model compatibility, resource needs, access requirements, and cost.

Personal and Public assistant configurations must remain logically separate. A public deployment must never have access to private Personal Assistant retrieval sources.

## 8.6 Security principles

- Never place API tokens or credentials in notebooks committed to GitHub.
- Use environment secrets or an appropriate secret manager.
- Do not expose private datasets in public repositories.
- Enforce authorization in the application before retrieval.
- Do not rely on the language model itself to enforce access control.
- Review logs for accidental storage of private prompts or responses.

## 8.7 Long-term global product requirements

A globally accessible general-purpose assistant will require more than a hosted model checkpoint. Future engineering and evaluation should address:

- Scalable inference and model-serving capacity.
- Latency, uptime, monitoring, logging, and incident response.
- Authentication, account isolation, authorization, and abuse prevention.
- Privacy controls, data retention, deletion, and secure memory boundaries.
- Search and retrieval infrastructure with source quality and freshness controls.
- Tool orchestration with permission checks and auditable actions.
- Multilingual support, accessibility, and regional usability.
- Multimodal processing where supported.
- Cost management, rate limits, and service reliability.
- Clear user-facing limitations, safety policies, and support processes.

These are future product requirements to investigate and implement in stages. They are not currently verified capabilities.

## 8.8 Current implementation status

The present work remains in the research, learning, and prototyping phase. No production deployment, global service availability, performance level, feature parity, or commercial readiness is claimed. Each capability must be implemented and validated before it is described as available.


## 8.9 Shared-hosting-first model deployment decision — 2026-12-29

The initial minimum-resource engineering benchmark is **512 MB RAM, one CPU core, and no GPU**. This is a target for measurement, not a guarantee that ordinary shared hosting can run Node.js or TensorFlow.js native bindings.

The development workflow is hybrid: local development/testing plus Google Colab for compute-heavy training. Training does not run on shared hosting; shared hosting is targeted for lightweight inference using exported model artifacts.

Before committing to a deployment backend, verify Node.js application support, persistent-process availability, native binding compatibility, memory/CPU limits, storage, and process timeouts on a representative host. Measure model size, peak memory, cold start, and inference latency. See [the from-scratch model plan](10-from-scratch-model-plan.md).


## 8.10 Multi-platform deployment and inference strategy — PROPOSED 2026-12-29

Amelio's product direction should include online web, desktop, and mobile applications. Do not equate the model with a particular runtime or application. Keep model artifacts and the inference contract portable, then implement and validate compatible runtimes for each target.

| Product target | Candidate deployment | Key constraint to validate |
|---|---|---|
| Online web | PHP application on Smartweb shared hosting | PHP execution limits, memory, CPU, request timeouts, and model size |
| Desktop | Local JavaScript application | Supported OS targets, package size, local RAM/CPU, and model runtime |
| Mobile | Local JavaScript-based application where feasible | Device RAM/CPU, battery, package/download size, and runtime compatibility |
| Online inference at scale | Separate inference host/service when justified | Cost, concurrency, latency, uptime, and operational control |

Local desktop/mobile inference can reduce demand on the central hosting account because the user's device performs the model calculations. It does not remove the need for online services for accounts, shared data, synchronization, or users who choose server inference.

PHP is a candidate for the first small server-side inference proof of concept, not a confirmed permanent runtime. Validate the actual Smartweb account and provider restrictions before deployment. Published shared-hosting restrictions on custom applications and persistent processes remain relevant; PHP inference must stay within the host's permitted request model and resource limits.

### Multi-model routing and hosting efficiency

A multi-model design can help with resource constraints when it uses **small, specialized models and selective routing**:

- Route each task to the smallest model that meets its quality requirement.
- Load only the selected model when possible, rather than keeping every model resident in memory.
- Use a small model for simple classification, routing, or narrow tasks, and reserve a larger model for requests that need it.
- Consider local device inference for suitable tasks, reducing central server computation.
- Measure the total cost of routing, model loading, memory, and latency.

Multi-model is not automatically cheaper. Running several models simultaneously, using ensembles, or repeatedly switching large model files can increase RAM, CPU, storage, and response time. It also does not override shared-hosting terms or create permission to run prohibited background services. Model routing should be introduced only after measured workloads demonstrate a benefit.

The initial 512 MB RAM / one CPU core target remains an engineering benchmark, not a verified Smartweb allocation. Record actual per-model artifact size, peak memory, cold-start time, latency, and concurrent-request behaviour on each target device/host.


## 8.11 Amelio Gateway and external API quota management — PROPOSED 2026-12-29

All Amelio clients should communicate with the Amelio backend, which routes approved external AI requests through one central Gateway. Planned provider adapters include Gemini, Groq, OpenRouter, and Cloudflare. Provider APIs, model availability, quotas, and pricing must be checked at implementation time.

The Gateway should track provider/model quota buckets across RPM, RPD, TPM/TPD, concurrency, spend, retry-after values, and reset timestamps where applicable. It should schedule requests, maintain a database-backed queue, use bounded exponential backoff with jitter, record usage and provider health, and support privacy-aware fallback. Limits are provider/project/model specific; do not treat a sample five-RPM limit as universal. Do not evade provider limits through account or key rotation.

### Shared-hosting implications

The Smartweb Starter shared-hosting environment is not assumed to support persistent workers, daemons, or custom services. A first Gateway proof of concept should be compatible with a permitted PHP/MySQL request-driven architecture: return a pending request ID, process bounded work only through allowed web requests or a provider-approved/permitted cron mechanism, and let the client poll for completion. Confirm actual account permissions before relying on cron or any background execution.

Provider API keys remain server-side. Queue entries, results, usage records, and logs must be authenticated and isolated by user/tenant. Provider fallback must respect data-sharing preferences and provider terms. If no provider or internal model is available, return an explicit delayed/unavailable status rather than fabricating a response.

The detailed logical design and pre-coding checklist are maintained in [the from-scratch model plan](10-from-scratch-model-plan.md).
