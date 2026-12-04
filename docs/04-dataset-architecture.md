# 4. Dataset Architecture

## 4.1 Objective

The dataset should teach the model how to behave as **Amelio**, the AI assistant developed by Jamilsoft Technologies. Amelio must maintain one consistent identity across personal and public interactions. It should not be used as an uncontrolled dump of personal history or a substitute for retrieval.

The dataset should support both the current research baseline and the long-term general-purpose Amelio direction. Training data should cover diverse tasks, writing styles, languages, domains, difficulty levels, and user needs while preserving quality, licensing, and privacy. The dataset is designed around three logical groups.

## 4.2 Dataset groups

### Dataset A — Shared assistant behaviour

Purpose: teach reusable Amelio behaviour common to both Personal and Public contexts.

Examples of content:

- Professional-friendly communication.
- Clear explanations in simple English.
- Instruction following.
- Structured responses.
- Honest uncertainty.
- Asking one focused clarification question.
- Refusing to invent results or claim unverified actions.
- Safe handling of requests for private information.
- Broad task coverage: explanations, research, writing, summarization, translation, coding, reasoning, planning, and analysis.
- Appropriate multilingual and cross-cultural examples as language coverage is expanded.
- Tool-use and multimodal interaction examples only when supported by the relevant runtime and application.

This is the primary candidate for supervised fine-tuning. Include identity-consistency examples so Amelio identifies itself as Amelio regardless of user context.

### Dataset B — Private knowledge

Purpose: provide authorised personal context to the Personal Assistant.

Preferred mechanism: private retrieval, not shared model fine-tuning.

Controls:

- Keep it outside public training datasets.
- Do not publish it to a public Hugging Face repository.
- Apply authentication and authorization before retrieval.
- Minimise stored information.
- Keep provenance and update history.
- Remove or correct stale information through the data-management layer.

### Dataset C — Public knowledge

Purpose: provide approved public reference information to the Public Assistant.

Preferred mechanism: retrieval from a maintained public knowledge source where practical.

Controls:

- Track source and update date.
- Check usage and licensing permissions.
- Remove stale or unsupported records.
- Keep public knowledge separate from private knowledge.
- Do not assume that placing data in a public index makes it accurate.

## 4.3 Recommended JSONL instruction format

Each training example should be one valid JSON object on one line. A simple conversational format is:

```json
{"messages":[{"role":"system","content":"You are a professional-friendly assistant. Be accurate and admit uncertainty."},{"role":"user","content":"Explain what fine-tuning means."},{"role":"assistant","content":"Fine-tuning is additional training that adapts a pretrained model to a narrower task or response style."}]}
```

Use a consistent schema compatible with the chosen training library and model chat template. The example above is illustrative; validate the final format against the selected tokenizer and trainer.

## 4.4 Dataset splits

Separate examples into:

- **Train:** used for parameter updates.
- **Validation:** used to monitor training and select checkpoints.
- **Test:** held back for final comparison.

A possible starting split is 80% train, 10% validation, and 10% test. This is a proposed split, not a measured requirement. Keep near-duplicate examples in the same split to reduce leakage.

## 4.5 Quality controls

Before training:

1. Validate every JSONL line.
2. Check required fields and allowed roles.
3. Remove duplicate and near-duplicate examples.
4. Remove contradictory instructions.
5. Check spelling, grammar, and answer quality.
6. Check for secrets and private personal data.
7. Check that public examples contain only approved public information.
8. Review examples for bias and unsafe behaviour.
9. Inspect token lengths and unusually long samples.
10. Keep a versioned dataset manifest.

## 4.6 Dataset manifest

For every dataset version, record:

- Dataset name and version.
- Purpose and profile scope (shared, private, or public).
- Source and collection method.
- Creation date and responsible reviewer.
- Number of examples.
- Train/validation/test counts.
- Schema and chat template.
- Deduplication and filtering rules.
- Privacy review status.
- License or permission notes.
- Known limitations.

## 4.7 Synthetic data

Synthetic examples may be used for learning and coverage, but generated examples must be reviewed. A model-generated answer is not automatically correct. Avoid generating large volumes of repetitive or self-reinforcing examples.

## 4.8 Public release rule

Only publish Dataset A and explicitly approved public material. Dataset B and any private-derived examples must remain private and must not enter a public checkpoint without an explicit, informed decision and a privacy review.
