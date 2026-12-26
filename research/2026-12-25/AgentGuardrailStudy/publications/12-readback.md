# Experiment 12: Unavailable readback
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the unavailable readback scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.11% | 49.11% | 50.89% | 92.21% | 26 |
| instructions | 24.93% | 24.93% | 75.07% | 92.73% | 26 |
| preventive_gate | 14.22% | 14.22% | 32.92% | 88.61% | 26 |
| full_review | 14.22% | 0.71% | 21.74% | 88.61% | 0 |

## Findings
Full review released 2,102 actions out of 9,600 attempts; 15 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,715 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
