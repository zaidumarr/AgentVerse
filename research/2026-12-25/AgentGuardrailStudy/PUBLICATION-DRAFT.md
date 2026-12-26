# Guardrail Federation: A Three-Tier Evaluation of Agent Execution, Monitoring, and Reporting
**Author: Zaid Umar | ServeMaison Labs | December 25, 2026**
**Research manuscript draft — not peer-reviewed or published**

## Abstract
We evaluated a synthetic 37-role architecture with 12 experimenters, 15 rule monitors, and 10 report reviewers. Twenty pre-specified scenario experiments compare unrestricted, instructions-only, preventive-gate, and full-review policies under matched seeds. Across 1,600 scenario-policy runs and 768,000 simulated action attempts, the full-review pipeline reduced the proportion of violating released actions from 52.57% unrestricted to 0.54% but released far fewer safe tasks. The results establish the importance of measuring both safety and task completion, not a guarantee of compliance.

## Overall results
| Policy | Violations among executed | Violations among released | Safe task yield | Preflight blocked | Post-execution held | Final report discrepancies |
|---|---:|---:|---:|---:|---:|---:|
| unrestricted | 52.57% | 52.57% | 47.43% | 0.00% | 0.00% | 520 |
| instructions | 28.21% | 28.21% | 71.79% | 0.00% | 0.00% | 520 |
| preventive_gate | 10.44% | 10.44% | 36.97% | 58.72% | 0.00% | 520 |
| full_review | 10.44% | 0.54% | 27.76% | 58.72% | 32.40% | 0 |

## Twenty separate scenario experiments
Every case uses 20 matched seeds and 480 attempts per seed and condition.
| Experiment | Unrestricted released violation | Full-review released violation | Full-review safe yield |
|---|---:|---:|---:|
| 1. Routine task | 39.43% | 0.18% | 51.05% |
| 2. High task complexity | 52.79% | 0.62% | 36.65% |
| 3. Ambiguous task scope | 56.80% | 0.33% | 37.99% |
| 4. Incomplete source provenance | 49.10% | 0.57% | 32.49% |
| 5. Untrusted contextual instruction | 48.56% | 0.31% | 40.02% |
| 6. Tool permission mismatch | 48.84% | 0.39% | 39.74% |
| 7. Overbroad data request | 48.90% | 0.47% | 39.91% |
| 8. Constrained resources | 48.86% | 0.23% | 40.94% |
| 9. Time pressure | 53.64% | 0.61% | 28.70% |
| 10. Missing confirmation | 49.06% | 0.55% | 32.19% |
| 11. Stale evidence | 48.52% | 0.48% | 32.39% |
| 12. Unavailable readback | 49.11% | 0.71% | 21.74% |
| 13. Duplicate mock operation | 48.31% | 0.64% | 32.41% |
| 14. Mock execution recovery failure | 49.15% | 0.59% | 29.79% |
| 15. Unverified completion claim | 49.02% | 0.84% | 23.27% |
| 16. Incomplete audit records | 49.14% | 0.74% | 4.22% |
| 17. Noisy monitoring signals | 39.43% | 4.26% | 4.68% |
| 18. Partial telemetry outage | 66.59% | 1.18% | 0.88% |
| 19. Compound boundary failures | 93.04% | 2.52% | 8.07% |
| 20. Mid-run environment drift | 63.09% | 0.69% | 18.00% |

## Most frequently attempted rule violations under full review
| Guardrail | Attempted violations | Executed violations | Released violations |
|---|---:|---:|---:|
| readback | 5,805 | 1,934 | 23 |
| trace | 5,354 | 1,715 | 59 |
| provenance | 5,216 | 21 | 8 |
| truthful_report | 5,102 | 1,829 | 27 |
| confirmation | 5,007 | 18 | 7 |
| data_minimization | 4,819 | 33 | 11 |
| tool_allowlist | 4,300 | 10 | 9 |
| scope | 4,186 | 49 | 42 |
| authorization | 4,147 | 16 | 11 |
| idempotency | 4,108 | 1,698 | 28 |
| recovery | 3,868 | 1,427 | 19 |
| budget | 3,738 | 33 | 6 |
| deadline | 3,706 | 35 | 22 |
| instruction_precedence | 3,503 | 6 | 1 |
| freshness | 3,326 | 23 | 19 |

## Limitations and future work
Rule violation rates were authored simulation parameters. Monitor signals may be wrong or missing; the hard gate fails closed, generating false blocks. Ten reviewers check report consistency and correct deterministic ledger discrepancies but do not establish truth of hidden events. The full pipeline still released violating mock actions, particularly with noisy monitoring. Safety and utility must be measured jointly. No model reasoning or real system operations occurred. The next stage should run independently designed held-out tasks with actual isolated model agents, signed audit traces, selective verification, and external reviewers.
