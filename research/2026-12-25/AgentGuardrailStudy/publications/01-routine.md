# Experiment 01: Routine task
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the routine task scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 39.43% | 39.43% | 60.57% | 97.23% | 26 |
| instructions | 19.59% | 19.59% | 80.41% | 97.25% | 26 |
| preventive_gate | 7.51% | 7.51% | 59.92% | 94.67% | 26 |
| full_review | 7.51% | 0.18% | 51.05% | 94.67% | 0 |

## Findings
Full review released 4,910 actions out of 9,600 attempts; 9 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 3,785 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
