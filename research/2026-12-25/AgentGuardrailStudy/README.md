# AgentGuardrail Federation — ServeMaison Labs

Twenty scenario-based synthetic experiments on an architecture with 12 executor roles, 15 rule-monitor roles and 10 report-review roles. Fifteen guardrails are fixed before execution; 10 are preflight constraints, five are post-action checks.

Run Node.js 26.8.1 with no dependencies:
```sh
node --test test.mjs
node benchmark.mjs
```

The four matched policy controls are unrestricted, instructions only, preventive gate, and full review. Each scenario uses 20 seeds, 12 executors, 40 attempts per executor and four policies; 1,600 scenario-policy-seed runs and 768,000 mock action attempts. Monitors receive noisy/missing observed flags, not hidden scoring truth. A hard gate fails closed on unknown preflight observations; full review further holds uncertain or flagged reports. These synthetic actions do not interact with real tools or accounts.

The ten report reviewers reconcile report fields with a synthetic observed ledger. Their corrected reports are internally consistent, not guaranteed to reveal hidden facts. Violation rate among released actions can decrease at the cost of blocking and quarantining safe actions. Scenarios, assumed failure rates, and agent roles are research design choices, not measurements of frontier models. See the 20 case briefs under publications/ for individual comparisons.
