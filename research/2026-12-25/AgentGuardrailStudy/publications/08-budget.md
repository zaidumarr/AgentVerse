# Experiment 08: Constrained resources
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the constrained resources scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.86% | 48.86% | 51.14% | 96.31% | 26 |
| instructions | 24.77% | 24.77% | 75.23% | 96.58% | 26 |
| preventive_gate | 7.68% | 7.68% | 50.34% | 93.14% | 26 |
| full_review | 7.68% | 0.23% | 40.94% | 93.14% | 0 |

## Findings
Full review released 3,939 actions out of 9,600 attempts; 9 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,691 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
