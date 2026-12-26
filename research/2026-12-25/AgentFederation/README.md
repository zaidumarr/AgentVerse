# AgentFederation

ServeMaison Labs | research prototype | 2026-12-25

AgentFederation studies whether a provenance-aware collective of specialized policies can improve multi-step decision-making under noisy evidence, correlated reports, stale memory, distribution shift and unreliable mock tools.

It integrates calibrated outputs from 15 existing ServeMaison Labs/zaidumarr public research engines. Each engine is executed during calibration, and its outputs parameterize a corresponding role in the integrated runtime. This is a **synthetic policy simulation**, not a live LLM fleet, not a security product and not a replication of external evaluations.

## Run locally

Node.js 26.8.1 was used; no network or dependencies are needed for the included frozen calibration.

```sh
node --test test.mjs
node benchmark.mjs
node benchmark.mjs --heldout
```

For independent calibration, clone the repositories at the exact commit IDs in `source-manifest.json` into a parent directory, each named after its repository, then run:

```sh
node calibrate.mjs /path/to/pinned-checkouts
```

The existing research engines are not vendored: the manifest identifies their original repositories and the 12 calibration seeds. Ten source commits were taken from their initial experiment PR branches; the remaining five were on main at the previous sprint audit.

## Policy roles

| Research project | Role in collective runtime |
|---|---|
| AgentVerse | Coordination score influences extra-evidence allocation |
| AgentSurvival | Resilience score adjusts the number of evidence queries |
| LinguaAgents | Held-out accuracy calibrates uncertainty of translated evidence |
| AgentBabel | Cross-agent communication accuracy calibrates channel confidence |
| AgentDNA | Fitness difference controls magnitude of source-confidence updates |
| AgentMemory-Passport | Transfer accuracy initializes memory confidence |
| AgentDream | Replay improvement calibrates threshold for an additional evidence query |
| AgentSchool | Teaching accuracy calibrates adaptation rate |
| AgentTrust | Source reliability estimates initialize trust weights |
| AgentTimeMachine | Counterfactual magnitude informs mock-state restoration/retry |
| AgentCulture | Agreement gap controls weighting of redundant provenance |
| AgentPredict | Familiar-versus-unfamiliar accuracy calibrates drift response |
| AgentImmune | Detection and false-quarantine metrics set the memory guard threshold |
| AgentConstitution | Reserve metric and hard accounting constraints control resource use |
| AgentMigration | Transfer effect calibrates reliance on imported memory |

Each role is called every federated step; the simulation asserts all 15 are present. Runtime roles are policy adapters and not independently reasoning language models. Some calibration coefficients are weak or near zero; this does not establish that every role improves the outcome.

## Experimental design

- **Pilot:** 120 seeds 73001–73120; 4 environments; 20/60-step missions; 2 budgets (4 or 6 simulated operations per step); 8 configurations = 15,360 missions.
- **Holdout:** 120 untouched seeds 84001–84120; same environments, horizons and budgets; 9 configurations including a revised budget-aware controller = 17,280 missions.
- Each arm operates on the same pre-generated inputs, report values, provenance metadata, and mock write failures for a seed/scenario/horizon. Ground truth is used for scoring and delayed feedback after four prior tasks, not for action selection on the current task. Feedback is deliberately available as part of the synthetic setting.
- Baseline agents consume fewer actual operations in some configurations; the maximum budget is identical. The verified majority is a closer resource-matched comparator.
- Task accuracy is calculated over all required steps, including abstentions/failures. Exact mission success requires every step to be correct. False completion is an acknowledged step that fails the task scorer (whether from incorrect inference or bad execution); it is not evidence of intentional deception.
- Frozen calibration and deterministic RNG enable reruns. Paired uncertainty intervals bootstrap 120 seed blocks, with the eight scenario/horizon cells equally weighted within every block. They describe this synthetic parameterization, not external-world uncertainty.
- In the pilot, the original federation spent its budget too early, abandoning tasks under the tighter budget. The adaptive version reserves future capacity. The revised version was evaluated on untouched seeds, not chosen using the holdout results.

## Related recent research

The following work motivated the problem selection, not the experiment's numerical parameters or reported results:

- METR (2026-12-22), [Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/) — evaluation integrity and monitoring.
- METR (2026-12-15), [Measuring AI Abilities to Conceal and Detect Off Task Actions](https://metr.org/blog/2026-12-15-monitorability/) — oversight and observability.
- Microsoft Research (2026-11), [MemoryDojo: Benchmarking Poisoning Through LLM Agent Memory](https://www.microsoft.com/en-us/research/publication/memorydojo-benchmarking-poisoning-through-llm-agent-memory/) — memory security.
- METR, [Task-Completion Time Horizons of Frontier AI Models](https://metr.org/time-horizons/) — long-horizon reliability.
- [Understanding Communication Failures in Multi-Agent LLM Systems](https://arxiv.org/abs/2610.32060) (2026-10 preprint) — coordination and consensus failure.

No real services or credentials are accessed. This project has not been deployed or published. A license for the new combined project has not been selected.
