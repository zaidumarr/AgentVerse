# Experiment 16: Incomplete audit records
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the incomplete audit records scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.14% | 49.14% | 50.86% | 82.77% | 26 |
| instructions | 24.97% | 24.97% | 75.03% | 82.53% | 26 |
| preventive_gate | 15.10% | 15.10% | 11.54% | 79.43% | 26 |
| full_review | 15.10% | 0.74% | 4.22% | 79.43% | 0 |

## Findings
Full review released 408 actions out of 9,600 attempts; 3 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,717 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
