# Amelio v0.1 — Character Bigram Implementation

## Scope

This milestone implements only the approved character-level Bigram baseline in JavaScript with TensorFlow.js on Node.js. It does not introduce RNN, LSTM, Transformer, chat, retrieval, memory, or provider-gateway functionality.

## Runtime and dependency choice

The portable default uses pure JavaScript `@tensorflow/tfjs` (pinned to 4.22.0) on CPU, preserving compatibility with the developer's Windows + Node.js 24.11.1 environment.

For Linux machines with a compatible NVIDIA CUDA/cuDNN installation, the project can optionally load `@tensorflow/tfjs-node-gpu@4.22.0`. Training automatically selects this native TensorFlow backend when installed and initialized successfully; otherwise it falls back to the pure JavaScript CPU backend. The GPU package is installed separately so Windows users do not need native CUDA bindings.

Set `AMELIO_TF_BACKEND=cpu` to force CPU, `AMELIO_TF_BACKEND=auto` (default) to prefer GPU and fall back to CPU, or `AMELIO_TF_BACKEND=gpu` to require GPU and fail rather than silently fall back. TensorFlow.js's Node GPU package is Linux-only and requires compatible NVIDIA CUDA/cuDNN libraries; verify the actual Colab runtime before training.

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
| Backend | Auto: CUDA GPU when available; otherwise TensorFlow.js CPU |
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

Training reports corpus loading, transition counts, batches per epoch, within-epoch progress, elapsed time and estimated remaining time. Batch input buffers are filled directly into typed arrays to avoid temporary slice/map allocations. These changes preserve the approved optimizer, learning rate, batch size, epoch limit, early stopping and training objective.

Training writes:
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


## Optional GPU runtime and Google Colab

The portable default remains `@tensorflow/tfjs@4.22.0` on CPU, preserving compatibility with the developer's Windows + Node.js 24.11.1 environment.

On Linux with a compatible NVIDIA CUDA/cuDNN installation, the project can optionally load `@tensorflow/tfjs-node-gpu@4.22.0`. Training automatically selects this native TensorFlow backend when it is installed and initializes successfully; otherwise it falls back to the pure JavaScript CPU backend. The GPU package is installed separately so Windows users do not need native CUDA bindings.

Backend selection:
- `AMELIO_TF_BACKEND=auto` (default): prefer GPU, fall back to CPU.
- `AMELIO_TF_BACKEND=cpu`: force the portable CPU backend.
- `AMELIO_TF_BACKEND=gpu`: require GPU; fail if the GPU backend cannot load or initialize.

TensorFlow.js's Node GPU package is Linux-only and requires compatible NVIDIA CUDA/cuDNN libraries. Do not assume every Colab image has a compatible CUDA stack; verify the selected backend before training.

### Google Colab GPU workflow

1. In Colab, select **Runtime → Change runtime type → T4 GPU** (or another available GPU).
2. Install the CUDA 11 runtime libraries expected by this TensorFlow.js native binding. The Colab driver can be newer; the required CUDA user-space libraries still need to be present.
3. Run the following notebook cells:

```python
!git clone https://github.com/jamilsoft-bot/AI-research.git
%cd AI-research
!node --version
!nvidia-smi
!npm install
!npm run install:gpu
!python -m pip install -q nvidia-cuda-runtime-cu11 nvidia-cublas-cu11 nvidia-cufft-cu11 nvidia-cusolver-cu11 nvidia-cusparse-cu11 nvidia-cudnn-cu11==8.9.6.50
!export LD_LIBRARY_PATH="$(python -c 'import site,glob,os; print(\":\".join(glob.glob(os.path.join(site.getsitepackages()[0], \"nvidia\", \"*\", \"lib\"))))'):${LD_LIBRARY_PATH:-}" && npm run check:backend
!export LD_LIBRARY_PATH="$(python -c 'import site,glob,os; print(\":\".join(glob.glob(os.path.join(site.getsitepackages()[0], \"nvidia\", \"*\", \"lib\"))))'):${LD_LIBRARY_PATH:-}" && npm test
!export LD_LIBRARY_PATH="$(python -c 'import site,glob,os; print(\":\".join(glob.glob(os.path.join(site.getsitepackages()[0], \"nvidia\", \"*\", \"lib\"))))'):${LD_LIBRARY_PATH:-}" && npm run train:bigram
```

The backend check must report `accelerator: nvidia-cuda-runtime-available` and `backend: tensorflow`; TensorFlow startup logs should also show that it created a `GPU:0` device. During training, use `nvidia-smi` in another cell to confirm GPU memory/use increases. If CUDA libraries are missing, auto mode reports the missing libraries and falls back to portable CPU. Use `AMELIO_TF_BACKEND=gpu` when you want a GPU-required run to fail instead of silently falling back. NVIDIA documents the CUDA 11 pip runtime/library packages used above.

Colab sessions are temporary. Copy the generated `artifacts/amelio-v0.1-bigram/best-model.json` and `training-report.json` to persistent Google Drive storage before the runtime is reclaimed.

### Windows workflow

Continue using `npm install`, `npm test`, and `npm run train:bigram`. In auto mode, Windows uses CPU when the Linux-only GPU package is absent.

### Verify the exported v0.1 checkpoint

After training has completed and both output files exist, run:

```bash
npm run verify:bigram-artifact
```

The verifier checks the artifact schema, model and architecture IDs, vocabulary and reserved-token identity, corpus/vocabulary hashes, transition matrix dimensions and finite values, approved training configuration, best-validation-epoch selection, report consistency, held-out test performance against the unigram baseline, and deterministic seeded/greedy generation. It exits non-zero if a check fails.
