# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentBabel
- Repo: https://github.com/ServeMaison-Labs/AgentBabel
- Ref: `feat/initial-experiment` / commit `1236ff73d0e3da2d482b47da41c6fbbebc3315c1`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Cross-agent greedy accuracy 58.0% versus 25% chance at 500 rounds.
- Next experiment: Measure channel noise, vocabulary scale, and transfer to held-out concepts with appropriate controls.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Training success | 0.2564 | 0.1800 | 0.3700 |
| rounds_100 | Cross-agent greedy accuracy | 0.4350 | 0.2083 | 0.5833 |
| rounds_100 | Chance baseline | 0.2500 | 0.2500 | 0.2500 |
| rounds_500 | Training success | 0.2968 | 0.2440 | 0.3840 |
| rounds_500 | Cross-agent greedy accuracy | 0.5800 | 0.4167 | 1.0000 |
| rounds_500 | Chance baseline | 0.2500 | 0.2500 | 0.2500 |


## Recorded test output

```text
✔ seeded reproducibility and finite metrics (4.865583ms)
✔ invalid inputs (0.254542ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 86.300666

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentBabel",
  "commit": "1236ff73d0e3da2d482b47da41c6fbbebc3315c1",
  "ref": "feat/initial-experiment",
  "name": "AgentBabel",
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
        "Training success": 0.29,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1002,
        "Training success": 0.21,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1003,
        "Training success": 0.28,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1004,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1005,
        "Training success": 0.32,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1006,
        "Training success": 0.3,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1007,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1008,
        "Training success": 0.18,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1009,
        "Training success": 0.18,
        "Cross-agent greedy accuracy": 0.20833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1010,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1011,
        "Training success": 0.24,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1012,
        "Training success": 0.37,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1013,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1014,
        "Training success": 0.22,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1015,
        "Training success": 0.19,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1016,
        "Training success": 0.3,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1017,
        "Training success": 0.22,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1018,
        "Training success": 0.28,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1019,
        "Training success": 0.32,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1020,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1021,
        "Training success": 0.35,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1022,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1023,
        "Training success": 0.22,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1024,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1025,
        "Training success": 0.22,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1026,
        "Training success": 0.21,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1027,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1028,
        "Training success": 0.29,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1029,
        "Training success": 0.21,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1030,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1031,
        "Training success": 0.24,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1032,
        "Training success": 0.3,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1033,
        "Training success": 0.2,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1034,
        "Training success": 0.32,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1035,
        "Training success": 0.24,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1036,
        "Training success": 0.25,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1037,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1038,
        "Training success": 0.18,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1039,
        "Training success": 0.19,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1040,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.2916666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1041,
        "Training success": 0.25,
        "Cross-agent greedy accuracy": 0.3333333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1042,
        "Training success": 0.23,
        "Cross-agent greedy accuracy": 0.2916666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1043,
        "Training success": 0.23,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1044,
        "Training success": 0.21,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1045,
        "Training success": 0.29,
        "Cross-agent greedy accuracy": 0.375,
        "Chance baseline": 0.25
      },
      {
        "seed": 1046,
        "Training success": 0.32,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1047,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1048,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1049,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1050,
        "Training success": 0.24,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Training success": 0.276,
        "Cross-agent greedy accuracy": 0.6666666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1002,
        "Training success": 0.33,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1003,
        "Training success": 0.28,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1004,
        "Training success": 0.272,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1005,
        "Training success": 0.384,
        "Cross-agent greedy accuracy": 0.75,
        "Chance baseline": 0.25
      },
      {
        "seed": 1006,
        "Training success": 0.346,
        "Cross-agent greedy accuracy": 0.7083333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1007,
        "Training success": 0.26,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1008,
        "Training success": 0.268,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1009,
        "Training success": 0.29,
        "Cross-agent greedy accuracy": 0.6666666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1010,
        "Training success": 0.256,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1011,
        "Training success": 0.256,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1012,
        "Training success": 0.286,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1013,
        "Training success": 0.292,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1014,
        "Training success": 0.374,
        "Cross-agent greedy accuracy": 1,
        "Chance baseline": 0.25
      },
      {
        "seed": 1015,
        "Training success": 0.302,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1016,
        "Training success": 0.278,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1017,
        "Training success": 0.244,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1018,
        "Training success": 0.328,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1019,
        "Training success": 0.34,
        "Cross-agent greedy accuracy": 0.6666666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1020,
        "Training success": 0.254,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1021,
        "Training success": 0.332,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1022,
        "Training success": 0.27,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1023,
        "Training success": 0.33,
        "Cross-agent greedy accuracy": 0.7083333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1024,
        "Training success": 0.314,
        "Cross-agent greedy accuracy": 0.7083333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1025,
        "Training success": 0.32,
        "Cross-agent greedy accuracy": 0.75,
        "Chance baseline": 0.25
      },
      {
        "seed": 1026,
        "Training success": 0.258,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1027,
        "Training success": 0.258,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1028,
        "Training success": 0.312,
        "Cross-agent greedy accuracy": 0.4166666666666667,
        "Chance baseline": 0.25
      },
      {
        "seed": 1029,
        "Training success": 0.316,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1030,
        "Training success": 0.296,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1031,
        "Training success": 0.288,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1032,
        "Training success": 0.302,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1033,
        "Training success": 0.264,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1034,
        "Training success": 0.328,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1035,
        "Training success": 0.272,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1036,
        "Training success": 0.324,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1037,
        "Training success": 0.286,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1038,
        "Training success": 0.292,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1039,
        "Training success": 0.286,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1040,
        "Training success": 0.262,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1041,
        "Training success": 0.278,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1042,
        "Training success": 0.268,
        "Cross-agent greedy accuracy": 0.5416666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1043,
        "Training success": 0.306,
        "Cross-agent greedy accuracy": 0.4583333333333333,
        "Chance baseline": 0.25
      },
      {
        "seed": 1044,
        "Training success": 0.284,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1045,
        "Training success": 0.3,
        "Cross-agent greedy accuracy": 0.6666666666666666,
        "Chance baseline": 0.25
      },
      {
        "seed": 1046,
        "Training success": 0.324,
        "Cross-agent greedy accuracy": 0.5833333333333334,
        "Chance baseline": 0.25
      },
      {
        "seed": 1047,
        "Training success": 0.28,
        "Cross-agent greedy accuracy": 0.5,
        "Chance baseline": 0.25
      },
      {
        "seed": 1048,
        "Training success": 0.324,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1049,
        "Training success": 0.328,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      },
      {
        "seed": 1050,
        "Training success": 0.324,
        "Cross-agent greedy accuracy": 0.625,
        "Chance baseline": 0.25
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Training success": {
        "mean": 0.2564,
        "min": 0.18,
        "max": 0.37
      },
      "Cross-agent greedy accuracy": {
        "mean": 0.435,
        "min": 0.20833333333333334,
        "max": 0.5833333333333334
      },
      "Chance baseline": {
        "mean": 0.25,
        "min": 0.25,
        "max": 0.25
      }
    },
    "rounds_500": {
      "Training success": {
        "mean": 0.29684,
        "min": 0.244,
        "max": 0.384
      },
      "Cross-agent greedy accuracy": {
        "mean": 0.5800000000000001,
        "min": 0.4166666666666667,
        "max": 1
      },
      "Chance baseline": {
        "mean": 0.25,
        "min": 0.25,
        "max": 0.25
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
