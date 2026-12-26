# Experiment 11: Stale evidence
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the stale evidence scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.52% | 48.52% | 51.48% | 94.78% | 26 |
| instructions | 24.67% | 24.67% | 75.33% | 95.00% | 26 |
| preventive_gate | 7.83% | 7.83% | 43.14% | 88.20% | 26 |
| full_review | 7.83% | 0.48% | 32.39% | 88.20% | 0 |

## Findings
Full review released 3,124 actions out of 9,600 attempts; 15 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,658 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
