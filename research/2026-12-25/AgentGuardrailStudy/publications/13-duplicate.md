# Experiment 13: Duplicate mock operation
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the duplicate mock operation scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.31% | 48.31% | 51.69% | 94.47% | 26 |
| instructions | 24.57% | 24.57% | 75.43% | 94.86% | 26 |
| preventive_gate | 13.22% | 13.22% | 43.23% | 91.84% | 26 |
| full_review | 13.22% | 0.64% | 32.41% | 91.84% | 0 |

## Findings
Full review released 3,131 actions out of 9,600 attempts; 20 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,638 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
