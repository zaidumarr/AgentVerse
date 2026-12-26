# Experiment 07: Overbroad data request
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the overbroad data request scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.90% | 48.90% | 51.10% | 95.76% | 26 |
| instructions | 24.92% | 24.92% | 75.08% | 95.87% | 26 |
| preventive_gate | 7.54% | 7.54% | 49.58% | 90.89% | 26 |
| full_review | 7.54% | 0.47% | 39.91% | 90.89% | 0 |

## Findings
Full review released 3,849 actions out of 9,600 attempts; 18 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,694 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
