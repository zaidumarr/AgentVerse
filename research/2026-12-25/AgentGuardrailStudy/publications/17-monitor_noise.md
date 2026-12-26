# Experiment 17: Noisy monitoring signals
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the noisy monitoring signals scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 39.43% | 39.43% | 60.57% | 83.09% | 26 |
| instructions | 19.59% | 19.59% | 80.41% | 83.36% | 26 |
| preventive_gate | 9.84% | 9.84% | 12.11% | 65.38% | 26 |
| full_review | 9.84% | 4.26% | 4.68% | 65.38% | 0 |

## Findings
Full review released 469 actions out of 9,600 attempts; 20 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 3,785 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
