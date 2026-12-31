# Amelio v0.2 — Character Embedding + Simple RNN

## Milestone

Amelio v0.2 introduces a character-level Simple Elman RNN. It is the next isolated milestone after the verified v0.1 character Bigram baseline. The v0.1 implementation and checkpoint remain unchanged.

**Model ID:** \`amelio-v0.2-simple-rnn\`  
**Architecture ID:** \`character_embedding_simple_rnn\`  
**Implementation:** JavaScript, Node.js, TensorFlow.js  
**Initialization:** Random; no pretrained weights.

## Architecture

The approved vocabulary contains 91 output tokens: BOS, EOS, UNK, and 88 observed character tokens.

For each input token:

\[
e_t = E[x_t]
\]

\[
h_t = \tanh(e_t W_e + h_{t-1} W_h + b_h)
\]

\[
z_t = h_t W_o + b_o
\]

The output distribution is the softmax of \(z_t\). The hidden state is reset to zero at the start of every independent sequence.

| Component | Shape | Parameters |
|---|---:|---:|
| Character embedding | 91 × 32 | 2,912 |
| Input-to-hidden matrix | 32 × 128 | 4,096 |
| Recurrent matrix | 128 × 128 | 16,384 |
| Hidden bias | 128 | 128 |
| Hidden-to-output matrix | 128 × 91 | 11,648 |
| Output bias | 91 | 91 |
| **Total** | | **35,259** |

The PAD ID is 91 and is input-only. It does not receive a trainable embedding row: padded inputs are mapped to a zero vector, and padded targets are excluded from loss. This preserves the 35,259-parameter count while keeping the 91 output classes unchanged.

## Data and sequence handling

The v0.1 corpus, vocabulary, normalization, and complete-document train/validation/test assignments are reused without modification.

Each document is encoded independently. Its next-token transitions are divided into non-overlapping sequences of 64 steps. A sequence never crosses a document boundary. Each sequence starts with a zero hidden state. The incomplete final sequence is right-padded with PAD; its padded target positions are loss-masked.

Sequences are shuffled as complete units each epoch. Individual characters are not shuffled. Training uses teacher forcing and backpropagation through all 64 steps.

## Approved training configuration

| Setting | Value |
|---|---:|
| Embedding dimension | 32 |
| Hidden dimension | 128 |
| Sequence length | 64 |
| Batch size | 64 sequences |
| Optimizer | Adam |
| Learning rate | 0.001 |
| Maximum epochs | 30 |
| Early-stopping patience | 5 |
| Global gradient-norm clipping | 1.0 |
| Random seed | 42 |
| Loss | Masked sparse categorical cross-entropy |
| Initial hidden state | Zero per sequence |

The loss is computed from the selected target log-probability at each step and averaged over non-PAD target positions. Validation and test evaluation do not request gradients. The checkpoint with the lowest validation cross-entropy is restored before test evaluation.

## Generation

Generation starts from BOS unless one valid vocabulary character is supplied as the starting character. The hidden state is maintained between generated characters. Temperature defaults to 1.0; greedy decoding and seeded sampling are supported. Output is limited to 512 generated characters. EOS stops generation. BOS, PAD, and UNK are never displayed.

Examples:

\`\`\`bash
npm run generate:rnn -- --greedy --max-length 200
npm run generate:rnn -- --temperature 0.8 --seed 42 --max-length 200
npm run generate:rnn -- --start A --temperature 1 --max-length 200
\`\`\`

## Commands

\`\`\`bash
npm install
npm test
npm run train:rnn
npm run verify:rnn-artifact
npm run generate:rnn -- --greedy
\`\`\`

Training uses the shared TensorFlow.js runtime selector. The local machine is the primary development environment; Colab GPU is optional. Tests deliberately force the CPU backend.

## Artifacts

Training writes:

- \`artifacts/amelio-v0.2-simple-rnn/best-model.json\`
- \`artifacts/amelio-v0.2-simple-rnn/training-report.json\`

The artifact contains the model and architecture IDs, vocabulary identity, dimensions, configuration, parameter count, best-epoch metadata, test metrics, and all six trainable weight tensors. The report records backend information, corpus sequence/token counts, epoch history, validation/test metrics, duration, and TensorFlow.js memory statistics.

## Evaluation and acceptance checks

- Every loss, gradient norm, and generated probability path must remain finite.
- A training step must update the embedding and all five remaining trainable tensors.
- PAD positions must not contribute to loss.
- Sequence construction must preserve source-document boundaries.
- Validation and test evaluation must not update model weights.
- The best validation checkpoint must be restored before final test evaluation.
- Artifact dimensions, finite weights, vocabulary identity, parameter count, and deterministic generation must verify.
- Test cross-entropy and perplexity are compared with the v0.1 test cross-entropy (2.45821773181581) and the smoothed unigram baseline (3.1206579935307195). The verifier reports those comparisons without assuming the outcome before training.

## Scope boundary

This milestone does not add LSTM, Transformer, chat UI, retrieval, creator memory, tool use, provider gateways, or application integration. Those remain separate future decisions. v0.1 files and artifacts are not overwritten.
