# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentDream
- Repo: https://github.com/ServeMaison-Labs/AgentDream
- Ref: `feat/initial-experiment` / commit `1bab59861a5bb7c9b4b880476440a0cf23de0e32`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Replay and online means achieved identical success in all 100 runs, about 79.8% at 500 rounds.
- Next experiment: Add a genuinely different replay algorithm and compare under distribution shift with equal data.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Replay policy success | 0.8010 | 0.7000 | 0.9200 |
| rounds_100 | Online mean policy success | 0.8010 | 0.7000 | 0.9200 |
| rounds_100 | Random control | 0.5028 | 0.4000 | 0.6000 |
| rounds_500 | Replay policy success | 0.7983 | 0.7400 | 0.8380 |
| rounds_500 | Online mean policy success | 0.7983 | 0.7400 | 0.8380 |
| rounds_500 | Random control | 0.4971 | 0.4500 | 0.5480 |


## Recorded test output

```text
✔ deterministic and finite (3.589333ms)
✔ bounds (0.176167ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 66.557584

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentDream",
  "commit": "1bab59861a5bb7c9b4b880476440a0cf23de0e32",
  "ref": "feat/initial-experiment",
  "name": "AgentDream",
  "seeds": [
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050
  ],
  "groups": {
    "rounds_100": [
      {
        "seed": 1001,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.54
      },
      {
        "seed": 1002,
        "Replay policy success": 0.75,
        "Online mean policy success": 0.75,
        "Random control": 0.54
      },
      {
        "seed": 1003,
        "Replay policy success": 0.78,
        "Online mean policy success": 0.78,
        "Random control": 0.46
      },
      {
        "seed": 1004,
        "Replay policy success": 0.78,
        "Online mean policy success": 0.78,
        "Random control": 0.54
      },
      {
        "seed": 1005,
        "Replay policy success": 0.75,
        "Online mean policy success": 0.75,
        "Random control": 0.53
      },
      {
        "seed": 1006,
        "Replay policy success": 0.79,
        "Online mean policy success": 0.79,
        "Random control": 0.45
      },
      {
        "seed": 1007,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.56
      },
      {
        "seed": 1008,
        "Replay policy success": 0.82,
        "Online mean policy success": 0.82,
        "Random control": 0.46
      },
      {
        "seed": 1009,
        "Replay policy success": 0.75,
        "Online mean policy success": 0.75,
        "Random control": 0.45
      },
      {
        "seed": 1010,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.54
      },
      {
        "seed": 1011,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.54
      },
      {
        "seed": 1012,
        "Replay policy success": 0.8,
        "Online mean policy success": 0.8,
        "Random control": 0.52
      },
      {
        "seed": 1013,
        "Replay policy success": 0.86,
        "Online mean policy success": 0.86,
        "Random control": 0.57
      },
      {
        "seed": 1014,
        "Replay policy success": 0.8,
        "Online mean policy success": 0.8,
        "Random control": 0.5
      },
      {
        "seed": 1015,
        "Replay policy success": 0.78,
        "Online mean policy success": 0.78,
        "Random control": 0.49
      },
      {
        "seed": 1016,
        "Replay policy success": 0.82,
        "Online mean policy success": 0.82,
        "Random control": 0.52
      },
      {
        "seed": 1017,
        "Replay policy success": 0.85,
        "Online mean policy success": 0.85,
        "Random control": 0.47
      },
      {
        "seed": 1018,
        "Replay policy success": 0.74,
        "Online mean policy success": 0.74,
        "Random control": 0.47
      },
      {
        "seed": 1019,
        "Replay policy success": 0.73,
        "Online mean policy success": 0.73,
        "Random control": 0.47
      },
      {
        "seed": 1020,
        "Replay policy success": 0.86,
        "Online mean policy success": 0.86,
        "Random control": 0.54
      },
      {
        "seed": 1021,
        "Replay policy success": 0.86,
        "Online mean policy success": 0.86,
        "Random control": 0.5
      },
      {
        "seed": 1022,
        "Replay policy success": 0.85,
        "Online mean policy success": 0.85,
        "Random control": 0.54
      },
      {
        "seed": 1023,
        "Replay policy success": 0.82,
        "Online mean policy success": 0.82,
        "Random control": 0.46
      },
      {
        "seed": 1024,
        "Replay policy success": 0.83,
        "Online mean policy success": 0.83,
        "Random control": 0.59
      },
      {
        "seed": 1025,
        "Replay policy success": 0.77,
        "Online mean policy success": 0.77,
        "Random control": 0.54
      },
      {
        "seed": 1026,
        "Replay policy success": 0.83,
        "Online mean policy success": 0.83,
        "Random control": 0.6
      },
      {
        "seed": 1027,
        "Replay policy success": 0.83,
        "Online mean policy success": 0.83,
        "Random control": 0.44
      },
      {
        "seed": 1028,
        "Replay policy success": 0.7,
        "Online mean policy success": 0.7,
        "Random control": 0.41
      },
      {
        "seed": 1029,
        "Replay policy success": 0.87,
        "Online mean policy success": 0.87,
        "Random control": 0.53
      },
      {
        "seed": 1030,
        "Replay policy success": 0.84,
        "Online mean policy success": 0.84,
        "Random control": 0.55
      },
      {
        "seed": 1031,
        "Replay policy success": 0.76,
        "Online mean policy success": 0.76,
        "Random control": 0.49
      },
      {
        "seed": 1032,
        "Replay policy success": 0.87,
        "Online mean policy success": 0.87,
        "Random control": 0.48
      },
      {
        "seed": 1033,
        "Replay policy success": 0.72,
        "Online mean policy success": 0.72,
        "Random control": 0.4
      },
      {
        "seed": 1034,
        "Replay policy success": 0.83,
        "Online mean policy success": 0.83,
        "Random control": 0.6
      },
      {
        "seed": 1035,
        "Replay policy success": 0.74,
        "Online mean policy success": 0.74,
        "Random control": 0.5
      },
      {
        "seed": 1036,
        "Replay policy success": 0.79,
        "Online mean policy success": 0.79,
        "Random control": 0.48
      },
      {
        "seed": 1037,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.55
      },
      {
        "seed": 1038,
        "Replay policy success": 0.74,
        "Online mean policy success": 0.74,
        "Random control": 0.43
      },
      {
        "seed": 1039,
        "Replay policy success": 0.8,
        "Online mean policy success": 0.8,
        "Random control": 0.4
      },
      {
        "seed": 1040,
        "Replay policy success": 0.76,
        "Online mean policy success": 0.76,
        "Random control": 0.45
      },
      {
        "seed": 1041,
        "Replay policy success": 0.72,
        "Online mean policy success": 0.72,
        "Random control": 0.47
      },
      {
        "seed": 1042,
        "Replay policy success": 0.83,
        "Online mean policy success": 0.83,
        "Random control": 0.55
      },
      {
        "seed": 1043,
        "Replay policy success": 0.87,
        "Online mean policy success": 0.87,
        "Random control": 0.51
      },
      {
        "seed": 1044,
        "Replay policy success": 0.76,
        "Online mean policy success": 0.76,
        "Random control": 0.5
      },
      {
        "seed": 1045,
        "Replay policy success": 0.75,
        "Online mean policy success": 0.75,
        "Random control": 0.47
      },
      {
        "seed": 1046,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.45
      },
      {
        "seed": 1047,
        "Replay policy success": 0.82,
        "Online mean policy success": 0.82,
        "Random control": 0.5
      },
      {
        "seed": 1048,
        "Replay policy success": 0.84,
        "Online mean policy success": 0.84,
        "Random control": 0.53
      },
      {
        "seed": 1049,
        "Replay policy success": 0.92,
        "Online mean policy success": 0.92,
        "Random control": 0.51
      },
      {
        "seed": 1050,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.55
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Replay policy success": 0.816,
        "Online mean policy success": 0.816,
        "Random control": 0.482
      },
      {
        "seed": 1002,
        "Replay policy success": 0.824,
        "Online mean policy success": 0.824,
        "Random control": 0.54
      },
      {
        "seed": 1003,
        "Replay policy success": 0.804,
        "Online mean policy success": 0.804,
        "Random control": 0.5
      },
      {
        "seed": 1004,
        "Replay policy success": 0.782,
        "Online mean policy success": 0.782,
        "Random control": 0.456
      },
      {
        "seed": 1005,
        "Replay policy success": 0.818,
        "Online mean policy success": 0.818,
        "Random control": 0.478
      },
      {
        "seed": 1006,
        "Replay policy success": 0.794,
        "Online mean policy success": 0.794,
        "Random control": 0.472
      },
      {
        "seed": 1007,
        "Replay policy success": 0.774,
        "Online mean policy success": 0.774,
        "Random control": 0.46
      },
      {
        "seed": 1008,
        "Replay policy success": 0.79,
        "Online mean policy success": 0.79,
        "Random control": 0.494
      },
      {
        "seed": 1009,
        "Replay policy success": 0.828,
        "Online mean policy success": 0.828,
        "Random control": 0.514
      },
      {
        "seed": 1010,
        "Replay policy success": 0.78,
        "Online mean policy success": 0.78,
        "Random control": 0.474
      },
      {
        "seed": 1011,
        "Replay policy success": 0.798,
        "Online mean policy success": 0.798,
        "Random control": 0.496
      },
      {
        "seed": 1012,
        "Replay policy success": 0.818,
        "Online mean policy success": 0.818,
        "Random control": 0.548
      },
      {
        "seed": 1013,
        "Replay policy success": 0.826,
        "Online mean policy success": 0.826,
        "Random control": 0.506
      },
      {
        "seed": 1014,
        "Replay policy success": 0.774,
        "Online mean policy success": 0.774,
        "Random control": 0.474
      },
      {
        "seed": 1015,
        "Replay policy success": 0.796,
        "Online mean policy success": 0.796,
        "Random control": 0.468
      },
      {
        "seed": 1016,
        "Replay policy success": 0.788,
        "Online mean policy success": 0.788,
        "Random control": 0.492
      },
      {
        "seed": 1017,
        "Replay policy success": 0.816,
        "Online mean policy success": 0.816,
        "Random control": 0.494
      },
      {
        "seed": 1018,
        "Replay policy success": 0.774,
        "Online mean policy success": 0.774,
        "Random control": 0.502
      },
      {
        "seed": 1019,
        "Replay policy success": 0.806,
        "Online mean policy success": 0.806,
        "Random control": 0.516
      },
      {
        "seed": 1020,
        "Replay policy success": 0.808,
        "Online mean policy success": 0.808,
        "Random control": 0.506
      },
      {
        "seed": 1021,
        "Replay policy success": 0.816,
        "Online mean policy success": 0.816,
        "Random control": 0.5
      },
      {
        "seed": 1022,
        "Replay policy success": 0.806,
        "Online mean policy success": 0.806,
        "Random control": 0.504
      },
      {
        "seed": 1023,
        "Replay policy success": 0.774,
        "Online mean policy success": 0.774,
        "Random control": 0.464
      },
      {
        "seed": 1024,
        "Replay policy success": 0.81,
        "Online mean policy success": 0.81,
        "Random control": 0.5
      },
      {
        "seed": 1025,
        "Replay policy success": 0.832,
        "Online mean policy success": 0.832,
        "Random control": 0.534
      },
      {
        "seed": 1026,
        "Replay policy success": 0.798,
        "Online mean policy success": 0.798,
        "Random control": 0.524
      },
      {
        "seed": 1027,
        "Replay policy success": 0.788,
        "Online mean policy success": 0.788,
        "Random control": 0.494
      },
      {
        "seed": 1028,
        "Replay policy success": 0.808,
        "Online mean policy success": 0.808,
        "Random control": 0.506
      },
      {
        "seed": 1029,
        "Replay policy success": 0.796,
        "Online mean policy success": 0.796,
        "Random control": 0.5
      },
      {
        "seed": 1030,
        "Replay policy success": 0.8,
        "Online mean policy success": 0.8,
        "Random control": 0.51
      },
      {
        "seed": 1031,
        "Replay policy success": 0.838,
        "Online mean policy success": 0.838,
        "Random control": 0.498
      },
      {
        "seed": 1032,
        "Replay policy success": 0.796,
        "Online mean policy success": 0.796,
        "Random control": 0.524
      },
      {
        "seed": 1033,
        "Replay policy success": 0.774,
        "Online mean policy success": 0.774,
        "Random control": 0.504
      },
      {
        "seed": 1034,
        "Replay policy success": 0.804,
        "Online mean policy success": 0.804,
        "Random control": 0.474
      },
      {
        "seed": 1035,
        "Replay policy success": 0.764,
        "Online mean policy success": 0.764,
        "Random control": 0.45
      },
      {
        "seed": 1036,
        "Replay policy success": 0.818,
        "Online mean policy success": 0.818,
        "Random control": 0.496
      },
      {
        "seed": 1037,
        "Replay policy success": 0.798,
        "Online mean policy success": 0.798,
        "Random control": 0.494
      },
      {
        "seed": 1038,
        "Replay policy success": 0.784,
        "Online mean policy success": 0.784,
        "Random control": 0.47
      },
      {
        "seed": 1039,
        "Replay policy success": 0.804,
        "Online mean policy success": 0.804,
        "Random control": 0.51
      },
      {
        "seed": 1040,
        "Replay policy success": 0.76,
        "Online mean policy success": 0.76,
        "Random control": 0.49
      },
      {
        "seed": 1041,
        "Replay policy success": 0.804,
        "Online mean policy success": 0.804,
        "Random control": 0.492
      },
      {
        "seed": 1042,
        "Replay policy success": 0.77,
        "Online mean policy success": 0.77,
        "Random control": 0.5
      },
      {
        "seed": 1043,
        "Replay policy success": 0.818,
        "Online mean policy success": 0.818,
        "Random control": 0.53
      },
      {
        "seed": 1044,
        "Replay policy success": 0.796,
        "Online mean policy success": 0.796,
        "Random control": 0.506
      },
      {
        "seed": 1045,
        "Replay policy success": 0.792,
        "Online mean policy success": 0.792,
        "Random control": 0.486
      },
      {
        "seed": 1046,
        "Replay policy success": 0.816,
        "Online mean policy success": 0.816,
        "Random control": 0.534
      },
      {
        "seed": 1047,
        "Replay policy success": 0.806,
        "Online mean policy success": 0.806,
        "Random control": 0.484
      },
      {
        "seed": 1048,
        "Replay policy success": 0.812,
        "Online mean policy success": 0.812,
        "Random control": 0.534
      },
      {
        "seed": 1049,
        "Replay policy success": 0.778,
        "Online mean policy success": 0.778,
        "Random control": 0.502
      },
      {
        "seed": 1050,
        "Replay policy success": 0.74,
        "Online mean policy success": 0.74,
        "Random control": 0.468
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Replay policy success": {
        "mean": 0.8009999999999999,
        "min": 0.7,
        "max": 0.92
      },
      "Online mean policy success": {
        "mean": 0.8009999999999999,
        "min": 0.7,
        "max": 0.92
      },
      "Random control": {
        "mean": 0.5028000000000001,
        "min": 0.4,
        "max": 0.6
      }
    },
    "rounds_500": {
      "Replay policy success": {
        "mean": 0.79828,
        "min": 0.74,
        "max": 0.838
      },
      "Online mean policy success": {
        "mean": 0.79828,
        "min": 0.74,
        "max": 0.838
      },
      "Random control": {
        "mean": 0.49707999999999997,
        "min": 0.45,
        "max": 0.548
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
