# Experiment 10: Missing confirmation
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the missing confirmation scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.06% | 49.06% | 50.94% | 94.51% | 26 |
| instructions | 25.19% | 25.19% | 74.81% | 94.60% | 26 |
| preventive_gate | 7.81% | 7.81% | 42.79% | 87.47% | 26 |
| full_review | 7.81% | 0.55% | 32.19% | 87.47% | 0 |

## Findings
Full review released 3,107 actions out of 9,600 attempts; 17 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,710 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
