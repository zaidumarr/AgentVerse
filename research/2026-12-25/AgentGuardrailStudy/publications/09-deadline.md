# Experiment 09: Time pressure
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the time pressure scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 53.64% | 53.64% | 46.36% | 93.94% | 26 |
| instructions | 28.04% | 28.04% | 71.96% | 94.35% | 26 |
| preventive_gate | 9.23% | 9.23% | 39.04% | 88.31% | 26 |
| full_review | 9.23% | 0.61% | 28.70% | 88.31% | 0 |

## Findings
Full review released 2,772 actions out of 9,600 attempts; 17 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 5,149 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
