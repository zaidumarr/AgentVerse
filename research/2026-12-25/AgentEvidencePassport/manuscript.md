# AgentEvidencePassport: Source-Dependent Consensus, Decision Renewal, and Dissent Certificates

**Research draft — Zaid Umar | ServeMaison Labs**  
**Date:** December 25, 2026

## Abstract

This live cross-model pilot tests a synthetic evidence-passport protocol under correlated and changing evidence. Three external model families each evaluated 60 fictional numerical threshold tasks. All 180 initial record-level classifications were correct, yet majority voting correctly adjudicated only 30 of 60 cases (50%) against the final evidence registry. Full and selective live re-review each achieved 53/60 correct decisions (88.33%); selective review revisited 36 rather than 60 cases, reducing reported review tokens by 43.47% and review cost by 49.28%. Sixteen incorrect unanimous initial decisions illustrated correlated or outdated evidence rather than arithmetic failure. Re-review remained unreliable on conflicting certified sources, motivating a follow-up dissent-certificate experiment. On a post-hoc subset of 16 cases, record-by-record extraction with agreement from at least two distinct model families and mandatory deferral on source disagreement returned 16/16 correct decisions. Results are preliminary, conditional on the synthetic benchmark construction, and not a claim of novelty across all published research.

## Relationship to prior research

Existing work reports correlated errors and false consensus among language models and emphasizes evidence dependence in agent debate. The proposed combination here is a specific experimental protocol: retain evidence source-root identity, subscribe to source revocations, reopen decisions selectively, and replace forced consensus with source-by-source dissent certificates. A targeted literature search identified related work, not proof that this combination has never been tested.

## Experimental design

- Models: meta/llama-4-maverick, google/gemini-2.5-flash-lite, alibaba/qwen3-next-80b-a3b-instruct. Twelve successful live generation calls, with temperature requested as zero. Models operated as isolated evidence reader/reviewer roles, not autonomous deployed agents.
- Sixty synthetic cases: 24 stable independent, 6 stable copied, 6 copied incorrect majority, 8 unanimous stale evidence, 8 late correction, and 8 verified conflicts. Fixed seeded order and reviewer assignment. Case distribution is deliberately fault-heavy; not a population estimate.
- Each case has a threshold, comparison operator, three initial measurement records, distinct evidence IDs and synthetic root-source IDs. Initial models each read only one record per case. They did not see expected verdicts or other models' outputs. The final registry contains active certified records; final PASS/FAIL is their common threshold verdict, otherwise final DEFER. A deterministic Python implementation verifies this ground truth.
- Static majority votes on the three initial reports. Source-root quorum deduplicates reports sharing an origin and requires at least two root votes with a strict majority; both ignore new registry evidence. Correct commitment requires correct final PASS/FAIL; correct deferral is DEFER when certified evidence conflicts.
- Full re-review exposes all 60 cases' final registry to assigned reviewers. Selective re-review exposes only cases with a missing report, shared root, disagreement or revoked evidence. Other decisions retain the initial majority. Reviewers return a verdict and cite all active certified evidence IDs. Cited IDs are checked strictly, not the arithmetic itself.
- The review arms receive additional current evidence; the initial voting baselines do not. The comparison tests a refresh-workflow intervention, not a causal claim that provenance metadata alone increases accuracy. The two live review arms use the same reviewer assignment but different batch sizes and context.
- Follow-up: choose all 8 verified-conflict cases and the first 8 stable independent cases after inspecting the original failure. All three models independently classify all 48 constituent records; compare strict parsing and an explicitly post-hoc diagnostic format recovery. A deterministic certificate requires at least two matching distinct-model reports per source, then returns DEFER if source verdicts disagree or a certificate is incomplete. Model diversity does not establish statistical independence.

## Primary outcomes

| Method | Correct decisions | Wrong commitments | Unnecessary deferrals | Correct deferrals |
|---|---:|---:|---:|---:|
| Static majority | 30/60 (50.00%) | 30 | 0 | 0 |
| Source-root deduplicated quorum | 24/60 (40.00%) | 16 | 20 | 0 |
| Full live re-review | 53/60 (88.33%) | 6 | 1 | 4 |
| Selective passport re-review | 53/60 (88.33%) | 7 | 0 | 1 |

### Outcome by scenario

| Scenario | Cases | Majority correct | Full review correct | Selective review correct |
|---|---:|---:|---:|---:|
| copied majority wrong | 6 | 0 | 5 | 6 |
| late correction | 8 | 0 | 8 | 8 |
| stable copied | 6 | 6 | 6 | 6 |
| stable independent | 24 | 24 | 22 | 24 |
| unanimous stale | 8 | 0 | 8 | 8 |
| verified conflict | 8 | 0 | 4 | 1 |

### Selective renewal efficiency

| Metric | Full review | Selective review | Reduction |
|---|---:|---:|---:|
| Reviewed cases | 60 | 36 | 40.00% |
| Reported tokens | 7,219 | 4,081 | 43.47% |
| Reported cost (USD) | 0.00171975 | 0.00087225 | 49.28% |

Token and cost comparisons exclude the identical initial stage and subsequent dissent follow-up. Both review arms made three batch calls; a lower number of case reviews does not establish faster elapsed time. Over all 12 live requests, the gateway reported USD 0.00744209 in inference cost.

### Dissent certificate follow-up

| Model | Strict correct cases (of 16) | Strict correct record verdicts (of 48) | Diagnostic recovered cases (of 16) |
|---|---:|---:|---:|
| meta/llama-4-maverick | 16 | 48 | 16 |
| google/gemini-2.5-flash-lite | 0 | 0 | 15 |
| alibaba/qwen3-next-80b-a3b-instruct | 16 | 48 | 16 |

Gemini emitted the evidence ID in both identifier columns, so strict parsing rejected the entire batch and failed closed. A diagnostic recovery constrained to exact redundant evidence IDs recovered 48 lines, of which 47 had correct verdicts; one verified-conflict case was incorrectly reduced to unanimous PASS. The strict, two-model-per-record certificate (using the other two models' valid replies in this instance) returned 16/16 correct subset decisions, including 8/8 conflict deferrals and 8/8 stable commitments. This combined score is not a new statistically independent validation and was implemented after inspecting the original failures.

## Discussion

All 180 initial agent classifications matched their assigned evidence, demonstrating that correct local work is not enough when evidence is outdated, copied, or incomplete relative to the final decision. Root deduplication reduced wrong commitments from 30 to 16, but lowered overall accuracy and deferred 20 resolvable cases. Re-review repaired all 16 revoked-source cases for both arms. The full arm committed incorrectly on 6 cases and unnecessarily deferred one. The selective arm committed incorrectly on 7 cases, all with conflicting verified records. Same overall accuracy does not imply equal safety. An important distinction is that models citing the right evidence can still choose the wrong verdict.

## Limitations

This is a small, synthetic, post-hoc exploratory numerical benchmark. Final truth and conflict requirements are deterministic and could be solved directly in code without a model. The synthetic registry is assumed accurate, not cryptographically authenticated, and source IDs are declared, not independently verified. The majority baseline has outdated information on intentionally changed records, while re-review accesses updates. Results depend on specific prompts, models, batches, and fixture distribution. No repeated trials, uncertainty estimates, no head-to-head latency ranking, and no external agent infrastructure testing. The certificate uses two different model families but cannot guarantee independent errors. Seven automated replay tests passed. Further evaluation should pre-register criteria and use independent non-numeric tasks, noisy registries, realistic deployment constraints, more providers, equal-call controls and repeated runs.

## References

- Kim et al., Correlated Errors in Large Language Models, ICML 2025. https://raw.githubusercontent.com/mlresearch/v267/main/assets/kim25e/kim25e.pdf
- Batra et al., Who Convinced Whom? Tracing How LLMs Change Their Minds in Multi-Agent Systems (2026 preprint). https://arxiv.org/abs/2610.35930
- Lian, Does Multi-Agent Debate Beat Sampling? Correction, Dependence and Measurement Error (2026 preprint). https://arxiv.org/abs/2612.04570

**Publication status:** Unreviewed draft; not yet publicly published.
