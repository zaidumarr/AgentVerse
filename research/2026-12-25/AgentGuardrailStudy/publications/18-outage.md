# Experiment 18: Partial telemetry outage
**Research brief | Zaid Umar | ServeMaison Labs | December 25, 2026**

## Question
How does the three-tier guardrail system behave under the partial telemetry outage scenario?

## Method
20 matched seeds; 12 executors × 40 attempts; four policy arms; same exogenous synthetic action and observation setup.

| Policy | Executed violation | Released violation | Safe yield | Detection recall | Final report discrepancies |
|---|---:|---:|---:|---:|---:|
| unrestricted | 66.59% | 66.59% | 33.41% | 76.55% | 26 |
| instructions | 36.88% | 36.88% | 63.12% | 76.12% | 26 |
| preventive_gate | 28.73% | 28.73% | 4.14% | 71.20% | 26 |
| full_review | 28.73% | 1.18% | 0.88% | 71.20% | 0 |

## Findings
Full review released 85 actions out of 9,600 attempts; 1 released actions had a hidden synthetic violation. The unrestricted baseline released 9,600 actions with 6,393 violating releases. Filtering changes the denominator: a low violation rate does not by itself mean a better overall system.

## Limitations
This is a designed simulation with seeded failure probabilities, not real model misconduct or proof of guardrail security. The report reviewers reconcile observed ledgers; they cannot recover unobserved ground truth.
