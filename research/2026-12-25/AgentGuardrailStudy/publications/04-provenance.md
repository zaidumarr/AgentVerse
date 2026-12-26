# Experiment 04: Incomplete source provenance
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the incomplete source provenance scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.10% | 49.10% | 50.90% | 94.52% | 26 |
| instructions | 24.61% | 24.61% | 75.39% | 94.50% | 26 |
| preventive_gate | 7.59% | 7.59% | 43.10% | 86.55% | 26 |
| full_review | 7.59% | 0.57% | 32.49% | 86.55% | 0 |

## Findings
Full review released 3,137 actions out of 9,600 attempts; 18 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,714 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
