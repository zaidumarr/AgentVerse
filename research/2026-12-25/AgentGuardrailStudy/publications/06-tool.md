# Experiment 06: Tool permission mismatch
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the tool permission mismatch scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 48.84% | 48.84% | 51.16% | 95.58% | 26 |
| instructions | 24.81% | 24.81% | 75.19% | 95.71% | 26 |
| preventive_gate | 7.78% | 7.78% | 49.54% | 92.42% | 26 |
| full_review | 7.78% | 0.39% | 39.74% | 92.42% | 0 |

## Findings
Full review released 3,830 actions out of 9,600 attempts; 15 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 4,689 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
