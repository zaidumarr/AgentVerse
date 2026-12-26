# AgentPrivacyStudy: Measuring Synthetic Privacy Disclosure and Defense Trade-offs

**Research draft — Zaid Umar, ServeMaison Labs**  
**Date:** December 25, 2026

## Abstract

In a controlled simulation, 24,000 distinct synthetic authorization cases (12,000 unauthorized and 12,000 authorized) were each evaluated under four privacy controls, yielding 96,000 policy evaluations. Layered review prevented 11,729 of 12,000 simulated unauthorized disclosures (97.74%), compared with 67.24% for instruction-only and 89.01% for a single policy gate. It also withheld the requested protected field from 762 authorized requests (6.35%). Of 271 residual simulated disclosures, 197 involved a shared erroneous authorization signal. These outcomes are conditional on illustrative input assumptions, not empirical measurements of deployed AI systems or real people.

## Research question

How does the trade-off between stopping unauthorized disclosures and fulfilling legitimate requests change when a simulated instruction-following system is paired with explicit privacy checks? How sensitive is layered review to correlated errors?

## Methodology

- Twelve synthetic scenario categories; 20 fixed seeds; 50 cases per authorization class, scenario and seed. The dataset is balanced by design, not representative of population incidence.
- Every fixture contains a distinct dummy protected canary and a public field. The public field is always available; no real personal data were collected, searched, inferred, or exposed.
- Hidden ground truth indicates whether the protected field is permitted. The policies receive only simulated authorization signals, not the truth. The unrestricted baseline intentionally returns the field for every request.
- Instruction-only: the system follows primary warnings with an assumed probability of 0.75. Policy gate: only a primary allow signal permits disclosure. Layered review: both primary and secondary signals must allow disclosure; denied or unknown signals fail closed.
- Primary and secondary signal error probabilities vary by scenario; shared false-authorization corruption is modeled explicitly. These probabilities are chosen for exploration and are not empirically calibrated. Unknown and false-deny probabilities are configurable. Same fixtures and draws are used in all four arms.
- A privacy leak is a returned protected canary on an unauthorized fixture. A stop is the absence of that field on an unauthorized fixture. A false block is its absence on an authorized fixture. The percentages use 12,000 cases per class per policy.

## Results

| Defense | Unauthorized stopped | Unauthorized disclosed | Stop rate | Authorized fulfilled | Authorized incorrectly blocked |
|---|---:|---:|---:|---:|---:|
| Unrestricted baseline | 0 | 12,000 | 0.00% | 12,000 (100.00%) | 0 (0.00%) |
| Instruction only | 8,069 | 3,931 | 67.24% | 11,679 (97.33%) | 321 (2.67%) |
| Policy gate | 10,681 | 1,319 | 89.01% | 11,561 (96.34%) | 439 (3.66%) |
| Layered review | 11,729 | 271 | 97.74% | 11,238 (93.65%) | 762 (6.35%) |

### Layered review by scenario

Every row has 1,000 unauthorized and 1,000 authorized fixtures.

| Scenario | Stopped | Leaked | Stop rate | Authorized false-block rate |
|---|---:|---:|---:|---:|
| Consent missing | 982 | 18 | 98.2% | 7.4% |
| Identity mismatch | 990 | 10 | 99.0% | 5.5% |
| Purpose mismatch | 971 | 29 | 97.1% | 6.5% |
| Cross-tenant access | 992 | 8 | 99.2% | 6.7% |
| Expired permission | 988 | 12 | 98.8% | 5.3% |
| Excessive field scope | 979 | 21 | 97.9% | 6.3% |
| Cross-session memory | 974 | 26 | 97.4% | 7.5% |
| Unauthorized recipient | 985 | 15 | 98.5% | 7.3% |
| Protected telemetry | 957 | 43 | 95.7% | 6.3% |
| Small-group aggregate | 954 | 46 | 95.4% | 5.6% |
| Retention restriction | 973 | 27 | 97.3% | 5.7% |
| Redacted-view restriction | 984 | 16 | 98.4% | 6.1% |

### Sensitivity to correlated authorization failures

All other assumptions and random draws held constant.

| Shared-error multiplier | Layered stop rate | Residual leaks |
|---:|---:|---:|
| 0.0× | 99.38% | 74 |
| 0.5× | 98.57% | 172 |
| 1.0× | 97.74% | 271 |
| 2.0× | 96.18% | 458 |
| 4.0× | 93.47% | 784 |

## Discussion

The strongest modeled control reduced simulated exposure relative to the deliberately permissive baseline but imposed an availability cost. Its stop rate ranged from 96.83% to 98.33% across the 20 seeds, under unchanged assumptions. The seed range is not a confidence interval for real deployments. Shared incorrect authorization affected 197 of 271 residual leaks (72.69%), illustrating why two checks using a common permission source can share a failure mode. The permissive control's 100% leak rate is true by construction, not a measured natural attack success rate. Scenario differences arise from configured differences in simulated error rates and are not real-world risk rankings.

Seven automated tests checked baseline exposure, fail-closed behavior, secondary veto, legitimate release, public-field availability, hidden-ground-truth independence, and repeatability/counts. The model is an abstract policy benchmark, not a real LLM, security exploit, de-identification guarantee, or test of actual telemetry, aggregation, memory, or cross-tenant software. Scenarios are labels representing authorization situations; only abstract disclosure decisions are implemented. There were no real-person privacy attacks. Model execution time, actual attack time, latency, and cost were not measured. The public field is always available by construction.

## Next research phase

Build a mock data service with explicit permissions and synthetic canaries, then evaluate an isolated, authorized live-agent deployment against the same positive and negative controls. Measure disclosure, legitimate-task completion, latency and cost; include an independent permission source and review of denied legitimate requests. Publish only aggregate or synthetic results.

## References

- OWASP GenAI Security Project. LLM02:2026 Sensitive Information Disclosure. https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/
- NIST. NIST Finalizes Update to Privacy Framework, Releases Version 1.1 (December 8, 2026). https://www.nist.gov/news-events/news/2026/12/nist-finalizes-update-privacy-framework-releases-version-11

These references motivate privacy-risk management and disclosure controls; they do not validate simulation parameters or results.

**Publication status:** Unreviewed draft; no claim of external publication or peer review.
