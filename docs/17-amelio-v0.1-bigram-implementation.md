# Amelio v0.1 — Character Bigram Implementation

## Scope

This milestone implements only the approved character-level Bigram baseline in JavaScript with TensorFlow.js on Node.js. It does not introduce RNN, LSTM, Transformer, chat, retrieval, memory, or provider-gateway functionality.

## Runtime and dependency choice

The project uses the pure JavaScript package `@tensorflow/tfjs` (pinned to 4.22.0), not `@tensorflow/tfjs-node`. The pure JavaScript CPU backend avoids downloading or compiling a native TensorFlow addon and is the selected compatibility path for the current Windows + Node.js 24.11.1 environment.

This choice prioritizes installation compatibility, not speed. The first training environment is the developer's local Windows computer; Colab and Kaggle are optional secondary environments, not prerequisites. CPU training performance and memory use are measured locally. A faster native or accelerated backend can be evaluated separately later, without changing the model specification or silently changing the runtime requirement.

## Model

- Vocabulary is loaded from `data/corpora/amelio-v0.1-en/cleaned/vocabulary.json`.
- Each source document is encoded independently as `[BOS, characters..., EOS]`.
- Training pairs are adjacent token IDs within each document. No pair crosses document boundaries.
- The trainable parameter is a float32 transition-logit matrix of shape `V × V`.
- For current token `i`, row `i` contains logits for the next token.
- Training objective is mean sparse negative log-likelihood, implemented with log-softmax and target-logit selection.
- Weights are initialized from a deterministic seeded pseudo-random generator; no pretrained weights are loaded.

## Training configuration

| Parameter | Value |
|---|---:|
| Seed | 42 |
| Backend | TensorFlow.js CPU |
| Optimizer | Adam |
| Learning rate | 0.01 |
| Batch size | 256 transitions |
| Maximum epochs | 100 |
| Early-stopping patience | 8 validation epochs |
| Generation maximum | 512 characters |

The best checkpoint is selected by validation cross-entropy. Test data is evaluated only after restoring the best validation checkpoint. The training report compares test cross-entropy against an add-one-smoothed unigram baseline estimated from training targets only.

## Commands

Install the pinned dependency:

```bash
npm install
```

Run unit tests:

```bash
npm test
```

Train:

```bash
npm run train:bigram
```

Generate text:

```bash
npm run generate:bigram
```

Optional generation environment variables: `TEMPERATURE`, `MAX_LENGTH`, `GREEDY=1`, `SEED`, and `START` (exactly one Unicode code point).

## Outputs

Training reports corpus loading, transition counts, batches per epoch, within-epoch progress, elapsed time and estimated remaining time. Batch input buffers are filled directly into typed arrays to avoid temporary slice/map allocations. These changes preserve the approved optimizer, learning rate, batch size, epoch limit, early stopping and training objective.\n\nTraining writes:
- `artifacts/amelio-v0.1-bigram/best-model.json`
- `artifacts/amelio-v0.1-bigram/training-report.json`

The portable JSON artifact contains the model ID, architecture ID, vocabulary identity, reserved IDs, normalization profile, matrix shape/type/values, generation defaults, training configuration/history, corpus manifest hash, vocabulary file hash, and source commit when supplied by the environment.

## Acceptance review

A successful process exit and finite losses are necessary but not sufficient. Review:
- train and validation loss curves;
- best validation epoch and early-stopping behaviour;
- held-out test cross-entropy/perplexity;
- whether test cross-entropy beats the smoothed unigram baseline;
- deterministic generation and artifact round-trip;
- runtime, peak memory, artifact size, and generation latency.

Do not claim that the model is conversational or generally intelligent. This version learns local next-character transitions only.
