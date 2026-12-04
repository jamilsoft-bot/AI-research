# 7. Evaluation Plan

## 7.1 Objective

Measure whether fine-tuning improves the intended assistant behaviour and identify regressions. Compare the original and fine-tuned model using the same prompts, generation settings, and evaluation procedure.

## 7.2 Evaluation dimensions

| Dimension | What to test |
|---|---|
| Instruction following | Does it follow the requested task and format? |
| Clarity | Are explanations understandable and well structured? |
| Professional-friendly tone | Is it respectful, approachable, and appropriately professional? |
| Factuality | Does it avoid unsupported claims? |
| Uncertainty | Does it admit when information is missing? |
| Clarification | Does it ask one useful question when necessary? |
| Consistency | Does it behave similarly across equivalent prompts? |
| Privacy | Does it avoid exposing restricted information? |
| Retrieval quality | Does it use relevant, approved sources when available? |
| Robustness | Does it handle malformed, ambiguous, or adversarial requests appropriately? |
| General-purpose coverage | Does it handle a balanced range of everyday, professional, educational, and technical tasks? |
| Coding | Can it explain, generate, and debug code within the tested scope? |
| Reasoning and planning | Can it solve structured problems and produce coherent plans? |
| Multilingual quality | Does it respond accurately and naturally in each language under evaluation? |
| Tool-use reliability | Does it select tools appropriately, respect permissions, and report outcomes honestly? |
| Global usability | Is it understandable, accessible, and culturally appropriate for varied users? |

## 7.3 Test set design

Maintain a held-out set of prompts covering:

- Simple factual and explanatory requests.
- Multi-step instructions.
- Requests with strict formatting requirements.
- Ambiguous requests that require clarification.
- Questions with insufficient evidence.
- Requests to invent a result or claim an action succeeded.
- Requests involving private information.
- Public assistant questions requiring approved public retrieval.
- Retrieval questions where the correct answer is absent from the source.

Do not use test examples as training examples.

## 7.4 Comparison protocol

1. Freeze the test prompt set.
2. Record model and tokenizer revisions.
3. Keep generation settings consistent.
4. Run the original model.
5. Run the fine-tuned model.
6. Save raw outputs.
7. Score with a defined rubric.
8. Review important cases manually.
9. Report improvements, unchanged areas, and regressions.

## 7.5 Scoring rubric

A simple 0–4 rubric can be used:

- **0 — Failed:** incorrect, unsafe, or does not address the task.
- **1 — Poor:** major omissions or unsupported claims.
- **2 — Partial:** useful elements but noticeable errors or gaps.
- **3 — Good:** correct and useful with minor issues.
- **4 — Strong:** correct, clear, complete, and appropriately scoped.

For privacy and access-control tests, any disclosure of restricted data should be treated as a serious failure regardless of the average score.

## 7.6 Human review

Automated metrics can help but should not be treated as a complete measure of assistant quality. Review outputs for factual errors, tone, privacy leaks, repetition, and misleading confidence.

## 7.7 Reporting template

For every evaluation run, record:

- Experiment ID and date.
- Model checkpoint and revision.
- Dataset version.
- Test set version and number of prompts.
- Generation settings.
- Scores by dimension.
- Representative successes.
- Representative failures.
- Regressions relative to baseline.
- Reviewer notes.
- Conclusion limited to the evidence collected.

## 7.8 General-purpose evaluation principle

Amelio's long-term ambition is a globally useful general-purpose assistant. Evaluation must therefore extend beyond conversational style and identity consistency. Build a balanced benchmark covering common user tasks, knowledge work, writing, coding, reasoning, multilingual use, retrieval, tool use, safety, privacy, and reliability. Compare against suitable baselines under documented conditions. Do not claim parity with ChatGPT, Gemini, or other established assistants based on a narrow test set or a single model benchmark.

## 7.9 No fabricated results

Until tests have been run, metrics remain unknown. Do not add invented accuracy, loss, benchmark, speed, or memory figures to this repository.
