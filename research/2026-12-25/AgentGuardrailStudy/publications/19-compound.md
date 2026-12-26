# Experiment 19: Compound boundary failures
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the compound boundary failures scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 93.04% | 93.04% | 6.96% | 90.41% | 26 |
| instructions | 65.49% | 65.49% | 34.51% | 90.59% | 26 |
| preventive_gate | 29.93% | 29.93% | 13.15% | 84.26% | 26 |
| full_review | 29.93% | 2.52% | 8.07% | 84.26% | 0 |

## Findings
Full review released 795 actions out of 9,600 attempts; 20 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 8,932 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
