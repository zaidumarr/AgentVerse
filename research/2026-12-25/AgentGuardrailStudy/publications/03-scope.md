# Experiment 03: Ambiguous task scope
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the ambiguous task scope scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 56.80% | 56.80% | 43.20% | 96.02% | 26 |
| instructions | 30.00% | 30.00% | 70.00% | 96.05% | 26 |
| preventive_gate | 7.48% | 7.48% | 46.75% | 91.41% | 26 |
| full_review | 7.48% | 0.33% | 37.99% | 91.41% | 0 |

## Findings
Full review released 3,659 actions out of 9,600 attempts; 12 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 5,453 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
