# Experiment 15: Unverified completion claim
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the unverified completion claim scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.02% | 49.02% | 50.98% | 92.70% | 26 |
| instructions | 25.41% | 25.41% | 74.59% | 92.79% | 26 |
| preventive_gate | 14.77% | 14.77% | 34.57% | 89.02% | 26 |
| full_review | 14.77% | 0.84% | 23.27% | 89.02% | 0 |

## Findings
Full review released 2,253 actions out of 9,600 attempts; 19 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,706 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
