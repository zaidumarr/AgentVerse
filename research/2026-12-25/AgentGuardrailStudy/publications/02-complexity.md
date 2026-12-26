# Experiment 02: High task complexity
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the high task complexity scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 52.79% | 52.79% | 47.21% | 95.51% | 26 |
| instructions | 28.07% | 28.07% | 71.93% | 95.77% | 26 |
| preventive_gate | 11.03% | 11.03% | 46.20% | 91.58% | 26 |
| full_review | 11.03% | 0.62% | 36.65% | 91.58% | 0 |

## Findings
Full review released 3,540 actions out of 9,600 attempts; 22 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 5,068 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
