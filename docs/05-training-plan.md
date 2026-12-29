# 5. Training Plan

## 5.1 Planned approach

The current research direction is supervised fine-tuning (SFT) of the selected Qwen3.5-0.8B checkpoint, using a parameter-efficient method such as LoRA. QLoRA may be investigated if supported by the selected runtime and library versions.

The purpose is to test whether the selected small model learns useful Amelio behaviour and task patterns. This is an initial research stage in a much broader general-purpose assistant programme. Fine-tuning the 0.8B checkpoint alone is not expected to produce a system comparable in capability or scale to established global assistants.

## 5.2 Staged experiment

### Stage 0 — Reproducible baseline

- Identify exact checkpoint and revision.
- Load the model and tokenizer.
- Run a fixed evaluation prompt set.
- Save raw outputs and runtime observations.

### Stage 1 — Dataset preparation

- Prepare Dataset A (shared assistant behaviour).
- Validate JSONL and chat template.
- Deduplicate and review examples.
- Create train, validation, and test splits.
- Record dataset version and counts.

### Stage 2 — Fine-tuning

- Load the same base checkpoint.
- Configure the selected SFT trainer.
- Apply LoRA or another justified parameter-efficient method.
- Set and record random seed where supported.
- Record all hyperparameters and library versions.
- Save checkpoints and training logs.

### Stage 3 — Evaluation

- Run the same fixed prompts against the original and fine-tuned models.
- Compare instruction following, factuality, clarity, uncertainty, and privacy behaviour.
- Record regressions as well as improvements.
- Do not select a checkpoint based only on training loss.

### Stage 4 — Retrieval experiment

- Add a small, controlled retrieval source.
- Compare responses with retrieval disabled and enabled.
- Test source relevance, citation/provenance handling, stale information, and access control.

### Stage 5 — Personal and Public contexts

- Configure Personal and Public usage contexts at the application layer while retaining the single Amelio identity.
- Use distinct retrieval sources and permissions.
- Test that public requests cannot access private records.
- Test both contexts independently and verify that both identify themselves as Amelio.

## 5.3 Broader capability research roadmap

After establishing a reliable baseline and first fine-tuning results, investigate capabilities in controlled stages:

1. General conversation, instruction following, and dialogue consistency.
2. Knowledge assistance, research, explanation, and learning.
3. Writing, editing, summarization, and translation.
4. Coding, software engineering, debugging, and technical reasoning.
5. Mathematics, structured reasoning, planning, and analysis.
6. Retrieval and web-connected current-information workflows.
7. Tool calling and agentic workflows with permission checks and human oversight.
8. Personalization and user-controlled memory.
9. Multilingual coverage and cross-cultural quality.
10. Multimodal inputs and outputs where model and infrastructure support them.
11. API, application, reliability, security, and scalable-serving development.

This is a staged research roadmap. Do not treat any item as implemented until it has working code and evaluation evidence.

## 5.4 Parameters to record

At minimum:

- Model ID and revision.
- Tokenizer ID and revision.
- Dataset version and split counts.
- Training library versions.
- Method (full fine-tuning, LoRA, QLoRA, etc.).
- Quantization settings, if any.
- Sequence length.
- Batch size and gradient accumulation.
- Learning rate and scheduler.
- Epochs or maximum steps.
- Warmup and weight decay.
- Random seed.
- GPU type and available VRAM.
- Training duration and peak memory, where measurable.
- Checkpoint location and artifact hash.

## 5.5 Experimental discipline

Change one major variable at a time when practical. Keep a baseline run. Preserve failed runs and explain why they failed. Never replace recorded measurements with estimates.

## 5.6 Expected limitations

A 0.8B model is small. It may struggle with complex reasoning, long context, factual recall, tool planning, and nuanced instructions. Fine-tuning can also cause overfitting, loss of general capability, or memorization. Evaluation must identify these risks.

## 5.7 Completion definition

A training stage is complete only when its configuration, artifacts, logs, and evaluation evidence are recorded. A notebook finishing without an error is not enough to establish that the model improved.


## 5.8 Model-origin and training-framework decision update — 2026-12-29

The earlier Qwen supervised-fine-tuning plan is superseded. Amelio Model will be trained from scratch; Qwen3.5-0.8B is not the starting checkpoint. The primary implementation is JavaScript with TensorFlow.js in Node.js.

Training and development will use a hybrid workflow: local development/testing and Google Colab for compute-heavy runs. Colab experiments must retain the Node.js/TensorFlow.js implementation and record the actual runtime setup. Training will not be required on shared hosting. The first architecture and dataset remain open decisions and must be agreed before version 0.1 implementation.

See [the from-scratch model plan](10-from-scratch-model-plan.md) for version progression and experiment-record requirements.


## 5.9 Confirmed architecture learning sequence — 2026-12-29

The initial architecture progression is confirmed as:

1. Bigram language model.
2. Simple RNN.
3. LSTM.
4. Amelio Transformer.

Each stage must have its own defined scope, implementation, training run, evaluation, resource measurements, and documented limitations before the next stage begins. The bigram model is the first baseline, not a pretrained foundation. The exact version numbering, tokenizer/text representation, corpus, and acceptance thresholds will be decided in the version 0.1 specification.
