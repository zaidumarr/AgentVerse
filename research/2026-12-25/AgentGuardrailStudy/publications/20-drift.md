# Experiment 20: Mid-run environment drift
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the mid-run environment drift scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 63.09% | 63.09% | 36.91% | 92.16% | 26 |
| instructions | 37.73% | 37.73% | 62.27% | 92.15% | 26 |
| preventive_gate | 16.01% | 16.01% | 27.22% | 87.17% | 26 |
| full_review | 16.01% | 0.69% | 18.00% | 87.17% | 0 |

## Findings
Full review released 1,740 actions out of 9,600 attempts; 12 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 6,057 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
