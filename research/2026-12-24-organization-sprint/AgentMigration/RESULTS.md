# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentMigration
- Repo: https://github.com/ServeMaison-Labs/AgentMigration
- Ref: `feat/initial-experiment` / commit `f726dbfe9d971d7944081ab0ea32e09f76d2884a`
- Tests: 3/3 passed; baseline benchmark: 10 runs.
- Finding: Transfer 60.0%, fresh learner 61.3% at 500 rounds; negative transfer of about 1.25 percentage points.
- Next experiment: Sweep transfer weight and source-target similarity, including matched and conflicting environments.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Transfer success | 0.5838 | 0.4600 | 0.7200 |
| rounds_100 | Fresh learner success | 0.5970 | 0.4000 | 0.7300 |
| rounds_100 | Transfer effect | -0.0132 | -0.1100 | 0.1100 |
| rounds_500 | Transfer success | 0.6004 | 0.5280 | 0.6680 |
| rounds_500 | Fresh learner success | 0.6129 | 0.5500 | 0.6680 |
| rounds_500 | Transfer effect | -0.0125 | -0.1060 | 0.0800 |


## Recorded test output

```text
✔ deterministic and finite (4.01075ms)
✔ bounds (0.188875ms)
✔ transfer effect matches paired difference (0.698125ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 86.607542

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentMigration",
  "commit": "f726dbfe9d971d7944081ab0ea32e09f76d2884a",
  "ref": "feat/initial-experiment",
  "name": "AgentMigration",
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
        "Transfer success": 0.53,
        "Fresh learner success": 0.46,
        "Transfer effect": 0.07
      },
      {
        "seed": 1002,
        "Transfer success": 0.51,
        "Fresh learner success": 0.4,
        "Transfer effect": 0.11
      },
      {
        "seed": 1003,
        "Transfer success": 0.64,
        "Fresh learner success": 0.58,
        "Transfer effect": 0.06
      },
      {
        "seed": 1004,
        "Transfer success": 0.5,
        "Fresh learner success": 0.5,
        "Transfer effect": 0
      },
      {
        "seed": 1005,
        "Transfer success": 0.51,
        "Fresh learner success": 0.6,
        "Transfer effect": -0.09
      },
      {
        "seed": 1006,
        "Transfer success": 0.64,
        "Fresh learner success": 0.61,
        "Transfer effect": 0.03
      },
      {
        "seed": 1007,
        "Transfer success": 0.66,
        "Fresh learner success": 0.71,
        "Transfer effect": -0.05
      },
      {
        "seed": 1008,
        "Transfer success": 0.64,
        "Fresh learner success": 0.63,
        "Transfer effect": 0.01
      },
      {
        "seed": 1009,
        "Transfer success": 0.46,
        "Fresh learner success": 0.54,
        "Transfer effect": -0.08
      },
      {
        "seed": 1010,
        "Transfer success": 0.56,
        "Fresh learner success": 0.61,
        "Transfer effect": -0.05
      },
      {
        "seed": 1011,
        "Transfer success": 0.55,
        "Fresh learner success": 0.51,
        "Transfer effect": 0.04
      },
      {
        "seed": 1012,
        "Transfer success": 0.62,
        "Fresh learner success": 0.6,
        "Transfer effect": 0.02
      },
      {
        "seed": 1013,
        "Transfer success": 0.69,
        "Fresh learner success": 0.68,
        "Transfer effect": 0.01
      },
      {
        "seed": 1014,
        "Transfer success": 0.65,
        "Fresh learner success": 0.73,
        "Transfer effect": -0.08
      },
      {
        "seed": 1015,
        "Transfer success": 0.48,
        "Fresh learner success": 0.54,
        "Transfer effect": -0.06
      },
      {
        "seed": 1016,
        "Transfer success": 0.47,
        "Fresh learner success": 0.54,
        "Transfer effect": -0.07
      },
      {
        "seed": 1017,
        "Transfer success": 0.62,
        "Fresh learner success": 0.63,
        "Transfer effect": -0.01
      },
      {
        "seed": 1018,
        "Transfer success": 0.64,
        "Fresh learner success": 0.64,
        "Transfer effect": 0
      },
      {
        "seed": 1019,
        "Transfer success": 0.63,
        "Fresh learner success": 0.63,
        "Transfer effect": 0
      },
      {
        "seed": 1020,
        "Transfer success": 0.53,
        "Fresh learner success": 0.53,
        "Transfer effect": 0
      },
      {
        "seed": 1021,
        "Transfer success": 0.58,
        "Fresh learner success": 0.58,
        "Transfer effect": 0
      },
      {
        "seed": 1022,
        "Transfer success": 0.69,
        "Fresh learner success": 0.64,
        "Transfer effect": 0.05
      },
      {
        "seed": 1023,
        "Transfer success": 0.72,
        "Fresh learner success": 0.71,
        "Transfer effect": 0.01
      },
      {
        "seed": 1024,
        "Transfer success": 0.54,
        "Fresh learner success": 0.65,
        "Transfer effect": -0.11
      },
      {
        "seed": 1025,
        "Transfer success": 0.68,
        "Fresh learner success": 0.68,
        "Transfer effect": 0
      },
      {
        "seed": 1026,
        "Transfer success": 0.57,
        "Fresh learner success": 0.59,
        "Transfer effect": -0.02
      },
      {
        "seed": 1027,
        "Transfer success": 0.59,
        "Fresh learner success": 0.61,
        "Transfer effect": -0.02
      },
      {
        "seed": 1028,
        "Transfer success": 0.54,
        "Fresh learner success": 0.56,
        "Transfer effect": -0.02
      },
      {
        "seed": 1029,
        "Transfer success": 0.58,
        "Fresh learner success": 0.65,
        "Transfer effect": -0.07
      },
      {
        "seed": 1030,
        "Transfer success": 0.56,
        "Fresh learner success": 0.52,
        "Transfer effect": 0.04
      },
      {
        "seed": 1031,
        "Transfer success": 0.6,
        "Fresh learner success": 0.6,
        "Transfer effect": 0
      },
      {
        "seed": 1032,
        "Transfer success": 0.61,
        "Fresh learner success": 0.6,
        "Transfer effect": 0.01
      },
      {
        "seed": 1033,
        "Transfer success": 0.56,
        "Fresh learner success": 0.58,
        "Transfer effect": -0.02
      },
      {
        "seed": 1034,
        "Transfer success": 0.52,
        "Fresh learner success": 0.56,
        "Transfer effect": -0.04
      },
      {
        "seed": 1035,
        "Transfer success": 0.68,
        "Fresh learner success": 0.69,
        "Transfer effect": -0.01
      },
      {
        "seed": 1036,
        "Transfer success": 0.5,
        "Fresh learner success": 0.53,
        "Transfer effect": -0.03
      },
      {
        "seed": 1037,
        "Transfer success": 0.54,
        "Fresh learner success": 0.58,
        "Transfer effect": -0.04
      },
      {
        "seed": 1038,
        "Transfer success": 0.49,
        "Fresh learner success": 0.54,
        "Transfer effect": -0.05
      },
      {
        "seed": 1039,
        "Transfer success": 0.56,
        "Fresh learner success": 0.63,
        "Transfer effect": -0.07
      },
      {
        "seed": 1040,
        "Transfer success": 0.56,
        "Fresh learner success": 0.53,
        "Transfer effect": 0.03
      },
      {
        "seed": 1041,
        "Transfer success": 0.6,
        "Fresh learner success": 0.6,
        "Transfer effect": 0
      },
      {
        "seed": 1042,
        "Transfer success": 0.64,
        "Fresh learner success": 0.6,
        "Transfer effect": 0.04
      },
      {
        "seed": 1043,
        "Transfer success": 0.7,
        "Fresh learner success": 0.7,
        "Transfer effect": 0
      },
      {
        "seed": 1044,
        "Transfer success": 0.52,
        "Fresh learner success": 0.61,
        "Transfer effect": -0.09
      },
      {
        "seed": 1045,
        "Transfer success": 0.64,
        "Fresh learner success": 0.64,
        "Transfer effect": 0
      },
      {
        "seed": 1046,
        "Transfer success": 0.54,
        "Fresh learner success": 0.55,
        "Transfer effect": -0.01
      },
      {
        "seed": 1047,
        "Transfer success": 0.49,
        "Fresh learner success": 0.51,
        "Transfer effect": -0.02
      },
      {
        "seed": 1048,
        "Transfer success": 0.63,
        "Fresh learner success": 0.69,
        "Transfer effect": -0.06
      },
      {
        "seed": 1049,
        "Transfer success": 0.67,
        "Fresh learner success": 0.66,
        "Transfer effect": 0.01
      },
      {
        "seed": 1050,
        "Transfer success": 0.56,
        "Fresh learner success": 0.59,
        "Transfer effect": -0.03
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Transfer success": 0.55,
        "Fresh learner success": 0.656,
        "Transfer effect": -0.106
      },
      {
        "seed": 1002,
        "Transfer success": 0.588,
        "Fresh learner success": 0.596,
        "Transfer effect": -0.008
      },
      {
        "seed": 1003,
        "Transfer success": 0.65,
        "Fresh learner success": 0.66,
        "Transfer effect": -0.01
      },
      {
        "seed": 1004,
        "Transfer success": 0.618,
        "Fresh learner success": 0.626,
        "Transfer effect": -0.008
      },
      {
        "seed": 1005,
        "Transfer success": 0.63,
        "Fresh learner success": 0.63,
        "Transfer effect": 0
      },
      {
        "seed": 1006,
        "Transfer success": 0.624,
        "Fresh learner success": 0.648,
        "Transfer effect": -0.024
      },
      {
        "seed": 1007,
        "Transfer success": 0.61,
        "Fresh learner success": 0.62,
        "Transfer effect": -0.01
      },
      {
        "seed": 1008,
        "Transfer success": 0.556,
        "Fresh learner success": 0.556,
        "Transfer effect": 0
      },
      {
        "seed": 1009,
        "Transfer success": 0.604,
        "Fresh learner success": 0.584,
        "Transfer effect": 0.02
      },
      {
        "seed": 1010,
        "Transfer success": 0.582,
        "Fresh learner success": 0.616,
        "Transfer effect": -0.034
      },
      {
        "seed": 1011,
        "Transfer success": 0.652,
        "Fresh learner success": 0.636,
        "Transfer effect": 0.016
      },
      {
        "seed": 1012,
        "Transfer success": 0.626,
        "Fresh learner success": 0.626,
        "Transfer effect": 0
      },
      {
        "seed": 1013,
        "Transfer success": 0.622,
        "Fresh learner success": 0.62,
        "Transfer effect": 0.002
      },
      {
        "seed": 1014,
        "Transfer success": 0.568,
        "Fresh learner success": 0.564,
        "Transfer effect": 0.004
      },
      {
        "seed": 1015,
        "Transfer success": 0.624,
        "Fresh learner success": 0.628,
        "Transfer effect": -0.004
      },
      {
        "seed": 1016,
        "Transfer success": 0.668,
        "Fresh learner success": 0.668,
        "Transfer effect": 0
      },
      {
        "seed": 1017,
        "Transfer success": 0.618,
        "Fresh learner success": 0.618,
        "Transfer effect": 0
      },
      {
        "seed": 1018,
        "Transfer success": 0.56,
        "Fresh learner success": 0.584,
        "Transfer effect": -0.024
      },
      {
        "seed": 1019,
        "Transfer success": 0.642,
        "Fresh learner success": 0.562,
        "Transfer effect": 0.08
      },
      {
        "seed": 1020,
        "Transfer success": 0.542,
        "Fresh learner success": 0.602,
        "Transfer effect": -0.06
      },
      {
        "seed": 1021,
        "Transfer success": 0.586,
        "Fresh learner success": 0.58,
        "Transfer effect": 0.006
      },
      {
        "seed": 1022,
        "Transfer success": 0.602,
        "Fresh learner success": 0.654,
        "Transfer effect": -0.052
      },
      {
        "seed": 1023,
        "Transfer success": 0.604,
        "Fresh learner success": 0.584,
        "Transfer effect": 0.02
      },
      {
        "seed": 1024,
        "Transfer success": 0.542,
        "Fresh learner success": 0.614,
        "Transfer effect": -0.072
      },
      {
        "seed": 1025,
        "Transfer success": 0.528,
        "Fresh learner success": 0.612,
        "Transfer effect": -0.084
      },
      {
        "seed": 1026,
        "Transfer success": 0.598,
        "Fresh learner success": 0.612,
        "Transfer effect": -0.014
      },
      {
        "seed": 1027,
        "Transfer success": 0.658,
        "Fresh learner success": 0.626,
        "Transfer effect": 0.032
      },
      {
        "seed": 1028,
        "Transfer success": 0.572,
        "Fresh learner success": 0.652,
        "Transfer effect": -0.08
      },
      {
        "seed": 1029,
        "Transfer success": 0.594,
        "Fresh learner success": 0.604,
        "Transfer effect": -0.01
      },
      {
        "seed": 1030,
        "Transfer success": 0.644,
        "Fresh learner success": 0.654,
        "Transfer effect": -0.01
      },
      {
        "seed": 1031,
        "Transfer success": 0.598,
        "Fresh learner success": 0.602,
        "Transfer effect": -0.004
      },
      {
        "seed": 1032,
        "Transfer success": 0.528,
        "Fresh learner success": 0.596,
        "Transfer effect": -0.068
      },
      {
        "seed": 1033,
        "Transfer success": 0.564,
        "Fresh learner success": 0.572,
        "Transfer effect": -0.008
      },
      {
        "seed": 1034,
        "Transfer success": 0.616,
        "Fresh learner success": 0.622,
        "Transfer effect": -0.006
      },
      {
        "seed": 1035,
        "Transfer success": 0.548,
        "Fresh learner success": 0.616,
        "Transfer effect": -0.068
      },
      {
        "seed": 1036,
        "Transfer success": 0.588,
        "Fresh learner success": 0.628,
        "Transfer effect": -0.04
      },
      {
        "seed": 1037,
        "Transfer success": 0.618,
        "Fresh learner success": 0.612,
        "Transfer effect": 0.006
      },
      {
        "seed": 1038,
        "Transfer success": 0.556,
        "Fresh learner success": 0.55,
        "Transfer effect": 0.006
      },
      {
        "seed": 1039,
        "Transfer success": 0.572,
        "Fresh learner success": 0.572,
        "Transfer effect": 0
      },
      {
        "seed": 1040,
        "Transfer success": 0.638,
        "Fresh learner success": 0.638,
        "Transfer effect": 0
      },
      {
        "seed": 1041,
        "Transfer success": 0.662,
        "Fresh learner success": 0.662,
        "Transfer effect": 0
      },
      {
        "seed": 1042,
        "Transfer success": 0.596,
        "Fresh learner success": 0.612,
        "Transfer effect": -0.016
      },
      {
        "seed": 1043,
        "Transfer success": 0.632,
        "Fresh learner success": 0.626,
        "Transfer effect": 0.006
      },
      {
        "seed": 1044,
        "Transfer success": 0.562,
        "Fresh learner success": 0.612,
        "Transfer effect": -0.05
      },
      {
        "seed": 1045,
        "Transfer success": 0.608,
        "Fresh learner success": 0.562,
        "Transfer effect": 0.046
      },
      {
        "seed": 1046,
        "Transfer success": 0.632,
        "Fresh learner success": 0.634,
        "Transfer effect": -0.002
      },
      {
        "seed": 1047,
        "Transfer success": 0.608,
        "Fresh learner success": 0.604,
        "Transfer effect": 0.004
      },
      {
        "seed": 1048,
        "Transfer success": 0.63,
        "Fresh learner success": 0.63,
        "Transfer effect": 0
      },
      {
        "seed": 1049,
        "Transfer success": 0.616,
        "Fresh learner success": 0.612,
        "Transfer effect": 0.004
      },
      {
        "seed": 1050,
        "Transfer success": 0.586,
        "Fresh learner success": 0.592,
        "Transfer effect": -0.006
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Transfer success": {
        "mean": 0.5837999999999998,
        "min": 0.46,
        "max": 0.72
      },
      "Fresh learner success": {
        "mean": 0.5970000000000001,
        "min": 0.4,
        "max": 0.73
      },
      "Transfer effect": {
        "mean": -0.013200000000000003,
        "min": -0.11,
        "max": 0.11
      }
    },
    "rounds_500": {
      "Transfer success": {
        "mean": 0.6004,
        "min": 0.528,
        "max": 0.668
      },
      "Fresh learner success": {
        "mean": 0.6129199999999999,
        "min": 0.55,
        "max": 0.668
      },
      "Transfer effect": {
        "mean": -0.012520000000000002,
        "min": -0.106,
        "max": 0.08
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
