# 2. Model Selection

## 2.1 Selected baseline

The chosen initial foundation model for this research is:

`Qwen/Qwen3.5-0.8B`

The project requirement is to develop an **Amelio-owned model derived/forked from this initial foundation**. The exact technical workflow—such as continued pretraining, supervised fine-tuning, parameter-efficient adaptation, or a combination—must be selected and recorded through experiments. The word "forked" establishes the intended Amelio model lineage; it should not be used to imply that a trained derivative or released checkpoint already exists.

The model choice is a project decision for experimentation and learning. It is not a claim that this model is the best model for every task or that it will run comfortably on every target device.

## 2.2 Why the 0.8B variant

The research discussion considered the Qwen3.5 0.6B and 0.8B size options and selected the 0.8B variant.

A larger parameter count can provide more representational capacity, but it also generally increases memory and compute requirements. The practical difference must be measured with the exact model revision, precision, runtime, context length, and inference configuration.

The 0.8B selection is therefore the agreed initial experiment baseline—not a promise of superior benchmark performance and not a commitment that the final global Amelio product must use a 0.8B model. A general-purpose assistant may ultimately require a larger model, multiple specialized models, model routing, external tools, retrieval, or a hybrid architecture. Those decisions should follow capability, cost, latency, and reliability evaluations.

## 2.3 Comparison framework: 0.6B vs 0.8B

| Dimension | 0.6B | 0.8B |
|---|---|---|
| Parameter scale | Smaller | Larger |
| Expected memory demand | Lower, all else equal | Higher, all else equal |
| Expected compute demand | Lower, all else equal | Higher, all else equal |
| Potential capacity | More constrained | More capacity in principle |
| Project decision | Not selected | Selected baseline |

Do not infer a guaranteed quality difference from parameter count alone. Compare both variants under equivalent prompts and evaluation conditions if a later experiment requires it.

## 2.4 Base model versus post-trained model

The exact repository identifier and available model variants must be checked on Hugging Face before downloading or training. Record whether the checkpoint is a base/pretrained model or an instruction-tuned/post-trained model.

This distinction matters:
- A **base model** is primarily pretrained to continue text and may need instruction fine-tuning to behave like an assistant.
- An **instruction-tuned model** has already received additional training to follow instructions and may be a useful behavioural baseline.

Do not silently treat these as interchangeable. Record the exact model repository, revision, configuration, tokenizer, and license shown by the model publisher.

## 2.5 Baseline procedure

Before fine-tuning:
1. Load the exact selected checkpoint in a clean Kaggle or Google Colab session.
2. Record the model ID and revision.
3. Record tokenizer and generation settings.
4. Run a fixed set of representative prompts.
5. Save outputs without editing them.
6. Record runtime, memory use, errors, and limitations.
7. Use the same prompt set later to evaluate the Amelio-derived model.

## 2.6 Model facts to verify during implementation

- Current model card and architecture details.
- License and permitted uses.
- Supported Transformers and related library versions.
- Context length and tokenizer configuration.
- Whether the chosen checkpoint is base or instruction-tuned.
- Supported quantization and inference methods.
- Compatibility with the selected Kaggle or Colab GPU.

The repository intentionally avoids hard-coding unverified benchmark scores or hardware claims.

## 2.7 Amelio model ownership and profile use

Amelio is intended to have its own model lineage derived/forked from Qwen3.5-0.8B. The model is a shared intelligence foundation candidate for both Amelio Personal and Amelio Business. The two assistant profiles may apply different system instructions, retrieval sources, memory stores, tools, permissions and workflows without requiring separate model identities.

Separate model variants or specialist models may be considered later if measured requirements justify them. No decision to train or deploy separate Personal and Business checkpoints has been made.

Model weights must not become a storage mechanism for private personal records or confidential business data. Keep user- and organisation-specific knowledge in appropriately isolated application-managed memory and retrieval systems.
