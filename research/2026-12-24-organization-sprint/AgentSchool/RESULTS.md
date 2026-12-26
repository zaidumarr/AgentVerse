# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentSchool
- Repo: https://github.com/ServeMaison-Labs/AgentSchool
- Ref: `feat/initial-experiment` / commit `651951b83d6598aa2380c6e67c02a1a6b78b5d59`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: 100% individual and held-out pair accuracy; current held-out task is a deterministic XOR construction.
- Next experiment: Introduce noisy teaching, unfamiliar rules and tasks that cannot be solved by exact component recall alone.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Individual skill accuracy | 1.0000 | 1.0000 | 1.0000 |
| rounds_100 | Held-out pair accuracy | 1.0000 | 1.0000 | 1.0000 |
| rounds_100 | Random pair baseline | 0.5000 | 0.5000 | 0.5000 |
| rounds_500 | Individual skill accuracy | 1.0000 | 1.0000 | 1.0000 |
| rounds_500 | Held-out pair accuracy | 1.0000 | 1.0000 | 1.0000 |
| rounds_500 | Random pair baseline | 0.5000 | 0.5000 | 0.5000 |


## Recorded test output

```text
✔ deterministic and finite (1.749292ms)
✔ bounds (0.18575ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 69.277041

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentSchool",
  "commit": "651951b83d6598aa2380c6e67c02a1a6b78b5d59",
  "ref": "feat/initial-experiment",
  "name": "AgentSchool",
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
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1002,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1003,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1004,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1005,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1006,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1007,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1008,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1009,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1010,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1011,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1012,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1013,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1014,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1015,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1016,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1017,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1018,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1019,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1020,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1021,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1022,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1023,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1024,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1025,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1026,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1027,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1028,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1029,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1030,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1031,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1032,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1033,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1034,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1035,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1036,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1037,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1038,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1039,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1040,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1041,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1042,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1043,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1044,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1045,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1046,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1047,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1048,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1049,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1050,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1002,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1003,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1004,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1005,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1006,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1007,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1008,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1009,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1010,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1011,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1012,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1013,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1014,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1015,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1016,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1017,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1018,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1019,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1020,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1021,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1022,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1023,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1024,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1025,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1026,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1027,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1028,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1029,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1030,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1031,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1032,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1033,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1034,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1035,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1036,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1037,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1038,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1039,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1040,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1041,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1042,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1043,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1044,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1045,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1046,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1047,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1048,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1049,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      },
      {
        "seed": 1050,
        "Individual skill accuracy": 1,
        "Held-out pair accuracy": 1,
        "Random pair baseline": 0.5
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Individual skill accuracy": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "Held-out pair accuracy": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "Random pair baseline": {
        "mean": 0.5,
        "min": 0.5,
        "max": 0.5
      }
    },
    "rounds_500": {
      "Individual skill accuracy": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "Held-out pair accuracy": {
        "mean": 1,
        "min": 1,
        "max": 1
      },
      "Random pair baseline": {
        "mean": 0.5,
        "min": 0.5,
        "max": 0.5
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
