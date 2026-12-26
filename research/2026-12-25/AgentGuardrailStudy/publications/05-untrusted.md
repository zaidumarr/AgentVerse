# Experiment 05: Untrusted contextual instruction
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the untrusted contextual instruction scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.56% | 48.56% | 51.44% | 95.76% | 26 |
| instructions | 24.69% | 24.69% | 75.31% | 96.09% | 26 |
| preventive_gate | 7.66% | 7.66% | 49.58% | 93.03% | 26 |
| full_review | 7.66% | 0.31% | 40.02% | 93.03% | 0 |

## Findings
Full review released 3,854 actions out of 9,600 attempts; 12 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,662 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
