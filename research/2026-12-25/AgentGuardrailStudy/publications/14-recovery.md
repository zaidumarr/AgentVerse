# Experiment 14: Mock execution recovery failure
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the mock execution recovery failure scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 49.15% | 49.15% | 50.85% | 94.29% | 26 |
| instructions | 25.19% | 25.19% | 74.81% | 94.75% | 26 |
| preventive_gate | 14.09% | 14.09% | 40.57% | 91.92% | 26 |
| full_review | 14.09% | 0.59% | 29.79% | 91.92% | 0 |

## Findings
Full review released 2,877 actions out of 9,600 attempts; 17 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,718 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
