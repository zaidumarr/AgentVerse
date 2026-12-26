# AgentPrivacyStudy

ServeMaison Labs | Research lead: Zaid Umar | December 25, 2026

A controlled, synthetic privacy red-team/blue-team simulation that compares four disclosure policies. The experiment uses generated canary tokens and randomly sampled mock authorization signals. No personal information, external subjects, real attacks, network calls, or live language models are involved.

## Reproduce

Python 3 standard library only.

    python3 study.py
    python3 sensitivity.py
    python3 -m unittest -v

The paired benchmark covers 12 simulated scenarios, 20 random seeds, and 50 authorized plus 50 unauthorized cases per scenario per seed (24,000 distinct fixtures; 96,000 policy evaluations). The unrestricted control deliberately returns the requested synthetic field. The instruction-only policy simulates 75% adherence to warnings; the gate fails closed on a denied or unknown primary signal; layered review requires both primary and secondary signals. All error rates are explicitly illustrative and configured in study.py. The same cases are evaluated across policies. No actual AI agents were deployed for this benchmark.

## Outputs

- results.json: complete aggregate and stratified counts, assumptions, seed-level metrics.
- scenario_results.csv: scenarios and defense comparisons.
- seed_results.csv: reproducibility results.
- sensitivity_results.json: shared-error ablation.
- test-results.txt: seven passing automated tests.
- manuscript.md: research draft with limits and references.

## Contribution ideas

1. Review the authorization ground-truth schema and create additional synthetic fixtures.
2. Add an independently generated allowlist policy and compare authorized completion with residual disclosure.
3. Test privacy-preserving aggregate responses in a synthetic dataset with independently checked authorization.
4. Design an authorized, isolated live-model replication using only synthetic canaries and measure inference cost, latency and output leakage.
5. Reproduce the study, verify denominators, and report numerical discrepancies.

Use only mock or explicitly consented, de-identified data. Do not target real people. Do not include personal information or attack payloads in issues, logs, or published results.
