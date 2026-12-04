# 6. Google Colab Workflow

## 6.1 Role of Colab

Google Colab is the selected development and experimentation environment. The actual GPU type, VRAM, RAM, runtime duration, and package availability depend on the session and account. Check them at the start of every run.

## 6.2 Notebook sequence

The planned notebook sequence is:

1. `01_environment_and_model_setup.ipynb` — inspect runtime, install compatible dependencies, load model and tokenizer.
2. `02_base_model_baseline.ipynb` — run baseline prompts and save outputs.
3. `03_dataset_validation.ipynb` — validate JSONL, inspect examples, check splits and token lengths.
4. `04_sft_lora_experiment.ipynb` — run the first controlled fine-tuning experiment.
5. `05_model_evaluation.ipynb` — compare base and fine-tuned checkpoints.
6. `06_retrieval_and_profiles.ipynb` — prototype retrieval and separate Personal/Public configurations.

These notebooks are a planned structure. They are not yet claimed to exist or have been executed.

## 6.3 Runtime setup checklist

At the beginning of a session:

- Record date and runtime type.
- Identify GPU model and available VRAM.
- Record system RAM and free disk space.
- Record Python version.
- Record installed versions of PyTorch, Transformers, Datasets, PEFT, and the selected trainer.
- Confirm the exact model ID and revision.
- Confirm that the model and dataset licenses/permissions allow the intended experiment.

## 6.4 Reproducibility

Each experiment should save:

- Notebook copy or source revision.
- Environment/package version record.
- Model and tokenizer revision.
- Dataset version.
- Configuration values.
- Training and evaluation logs.
- Output checkpoint or adapter reference.
- A short result summary and known limitations.

Do not rely on a temporary Colab runtime as the only copy of important work.

## 6.5 Artifact storage

Use GitHub for source notebooks, documentation, configuration examples, and small non-sensitive experiment records.

Use Hugging Face for model artifacts when appropriate. Large model weights should not be committed directly to GitHub. Keep private datasets and credentials out of public repositories and public model repositories.

## 6.6 Practical constraints

Free or limited Colab sessions can disconnect, change GPU availability, or impose resource limits. Save checkpoints and logs at sensible intervals. If a run does not fit, reduce memory pressure or revise the experiment rather than claiming that it completed.

## 6.7 Dependency discipline

Do not assume that the newest package versions are mutually compatible. Record a tested set of versions for each successful run. When an installation or API changes, document the change and rerun the relevant checks.
