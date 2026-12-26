# AgentFederation — Experiment Sprint 02
**ServeMaison Labs | December 25, 2026**

## Executive summary
We built a shared, synthetic agentic decision-and-execution benchmark calibrated using the actual engines of all 15 public research projects. The architecture combines provenance-aware evidence, resource allocation, memory hygiene, source adaptation and mock execution verification. A 15,360-mission pilot revealed a budget-starvation failure; a revised controller was then tested on 17,280 untouched-seed missions. Total: 32,640 distinct mission-policy configurations over 240 environmental seeds and 1,305,600 required task steps. The deterministic reruns are not counted as extra independent trials. Eight unit/invariant tests pass.

## Held-out results
Aggregate means weight each scenario/horizon/seed cell equally. False completion is incorrect task outcome among acknowledged steps. Cost is simulated operations per required step.

| Budget | Policy | Step accuracy | Exact mission success | False completion | Actual cost | Abstained steps |
|---:|---|---:|---:|---:|---:|---:|
| 4 | solo | 71.87% | 1.25% | 27.49% | 2.00 | 0.00% |
| 4 | majority | 74.25% | 1.67% | 25.08% | 4.00 | 0.00% |
| 4 | majority_verified | 75.59% | 1.88% | 23.81% | 4.00 | 0.00% |
| 4 | federation | 66.88% | 0.00% | 14.62% | 3.97 | 19.58% |
| 4 | no_provenance | 65.99% | 0.00% | 16.00% | 3.97 | 19.29% |
| 4 | no_memory_guard | 66.60% | 0.00% | 14.86% | 3.97 | 19.61% |
| 4 | no_verification | 80.10% | 4.17% | 18.66% | 3.97 | 0.00% |
| 4 | no_adaptation | 64.56% | 0.00% | 17.76% | 3.97 | 19.87% |
| 4 | adaptive_federation | 76.05% | 1.46% | 18.93% | 4.00 | 0.00% |
| 6 | solo | 71.87% | 1.25% | 27.49% | 2.00 | 0.00% |
| 6 | majority | 74.25% | 1.67% | 25.08% | 4.00 | 0.00% |
| 6 | majority_verified | 78.03% | 2.60% | 21.61% | 5.25 | 0.00% |
| 6 | federation | 85.15% | 8.44% | 14.08% | 5.35 | 0.00% |
| 6 | no_provenance | 83.32% | 3.02% | 15.67% | 5.33 | 0.01% |
| 6 | no_memory_guard | 84.74% | 8.75% | 14.44% | 5.36 | 0.00% |
| 6 | no_verification | 80.35% | 4.48% | 18.40% | 4.11 | 0.00% |
| 6 | no_adaptation | 82.42% | 8.65% | 16.98% | 5.40 | 0.01% |
| 6 | adaptive_federation | 85.14% | 8.33% | 14.08% | 5.35 | 0.00% |

## Paired holdout comparisons
The intervals are seed-block bootstrap results, not external validity claims.

| Budget | Adaptive federation vs. | Accuracy difference (percentage points) | 95% bootstrap interval (pp) |
|---:|---|---:|---:|
| 4 | solo | +4.18 | [+3.63, +4.72] |
| 4 | majority | +1.80 | [+1.23, +2.39] |
| 4 | majority_verified | +0.46 | [-0.23, +1.11] |
| 4 | federation | +9.17 | [+8.62, +9.70] |
| 4 | no_provenance | +10.06 | [+9.53, +10.57] |
| 4 | no_memory_guard | +9.45 | [+8.92, +9.98] |
| 4 | no_verification | -4.05 | [-4.52, -3.59] |
| 4 | no_adaptation | +11.49 | [+10.88, +12.12] |
| 6 | solo | +13.27 | [+12.51, +14.02] |
| 6 | majority | +10.90 | [+10.18, +11.62] |
| 6 | majority_verified | +7.12 | [+6.51, +7.72] |
| 6 | federation | -0.01 | [-0.04, +0.02] |
| 6 | no_provenance | +1.83 | [+1.35, +2.31] |
| 6 | no_memory_guard | +0.40 | [+0.15, +0.64] |
| 6 | no_verification | +4.79 | [+4.27, +5.31] |
| 6 | no_adaptation | +2.72 | [+2.26, +3.22] |

## Key findings
- At six operations per step, the adaptive federation reached 85.14% mean step accuracy versus 78.03% for verified majority; it also reduced incorrect acknowledged completions (14.08% vs 21.61%). Exact mission success remains low (8.33% vs 2.60%), especially in long and degraded missions.
- At four operations per step, adaptive federation eliminated abstention and improved the original federation from 66.88% to 76.05% step accuracy. Its 0.46 pp advantage over verified majority is inconclusive under the paired interval; no-verification federation achieved 80.10% but had no readbacks. At budget four, both adaptive federation and no-verification left 8.22% execution mismatches because readback did not leave enough room to repair. Adaptive federation also had slightly more incorrect acknowledgements than that no-verification arm under this budget. Verification, evidence collection and repair compete for the same limited budget.
- Under 60-step drift at budget six, adaptive federation achieved about 84.4% vs 62.0% verified majority and 70.0% without adaptation. This synthetic setting supplies delayed labels, which are not always available in real deployments.
- Under contaminated memory with 20-step missions and budget six, the original guarded federation used corrupted memory on 6.6% of steps, vs 19.6% in the matched no-memory-guard ablation; the adaptive federation also recorded 6.6%. Memory corruption was not eliminated.
- The no-adaptation arm sometimes had higher strict mission success, despite lower mean accuracy; average accuracy alone is not sufficient.

## Limits
These are synthetic binary-decision tasks, not LLM agents or real external tools. Ground-truth feedback is available after four prior tasks. Risk levels, metadata quality, budget and roles are designed assumptions; shared-source correlations are simplified. The 15 engines were executed for calibration, then their metrics informed policy adapters, not live interconnected language models. The role count alone does not show that each role improves reliability. The experiment tests architecture-level decisions under specified scenarios, not human-level intelligence, security guarantees, or actual frontier-model performance. No GitHub projects were changed or published.

## Next research questions
1. Adaptive verification: use risk-driven readback allocation under tight budgets, compared with matched cost and no-verification controls.
2. Formal evidence passports: track signed, typed provenance and distinguish confirmed state from confirmed task correctness.
3. Replace synthetic delayed labels with independent real validation signals; compare with frozen and online trust priors.
4. Move from role calibration to an isolated live LLM-agent pilot with independent graders and explicit permissions.
5. Evaluate asynchronous messages, model diversity, noisy verification and realistic tool latency.

## Reproducibility and sources
See README.md, source-manifest.json, calibration.json, engine.mjs, test.mjs, benchmark.mjs, pilot and holdout raw NDJSON files and their summaries in the code archive. The five external research references and project-to-role mapping are listed in README.md.
