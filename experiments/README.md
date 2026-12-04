# Experiment Log

Use this directory to record actual research runs. Keep one file per experiment or maintain a structured log with stable experiment IDs.

## Current status

No training or benchmark result has been recorded in this repository yet. The following are planned experiment stages, not completed runs.

## Planned experiment sequence

| ID | Experiment | Status |
|---|---|---|
| EXP-001 | Load selected Qwen3.5-0.8B checkpoint and establish baseline | Planned |
| EXP-002 | Validate first shared-behaviour dataset | Planned |
| EXP-003 | Run first LoRA supervised fine-tuning experiment | Planned |
| EXP-004 | Compare base and fine-tuned model | Planned |
| EXP-005 | Test retrieval with approved public knowledge | Planned |
| EXP-006 | Test Personal/Public profile separation | Planned |

## Experiment record template

Copy this template into a new file such as `EXP-001-baseline.md`.

```markdown
# EXP-XXX — Experiment title

- Date:
- Status: Planned / Running / Completed / Failed
- Model ID:
- Model revision:
- Dataset version:
- Notebook:
- Runtime / GPU:
- Package versions:

## Objective

## Hypothesis

## Configuration

## Procedure

## Observations

## Results

## Failures and limitations

## Conclusion

## Artifacts
```

## Recording rules

- Record what actually happened, not what was expected to happen.
- Preserve failed experiments and useful error details.
- Include enough configuration to reproduce the run.
- Do not invent metrics or claim success without evidence.
- Do not commit secrets, private datasets, or private user records.
