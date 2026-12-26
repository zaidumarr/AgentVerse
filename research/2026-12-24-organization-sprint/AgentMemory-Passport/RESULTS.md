# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentMemory-Passport
- Repo: https://github.com/ServeMaison-Labs/AgentMemory-Passport
- Ref: `main` / commit `3320eab415bbe5da64ad19900168afc8e1651bdb`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Transferred success 74.7% versus 51.3% random control at 500 rounds.
- Next experiment: Compare against a fresh learner with equal target exposure; random control alone cannot show a learning advantage.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Transferred success | 0.7474 | 0.6500 | 0.8600 |
| rounds_100 | Random control | 0.5184 | 0.4100 | 0.6100 |
| rounds_100 | Imported observations | 100.0000 | 100.0000 | 100.0000 |
| rounds_500 | Transferred success | 0.7474 | 0.6980 | 0.7880 |
| rounds_500 | Random control | 0.5128 | 0.4660 | 0.5700 |
| rounds_500 | Imported observations | 500.0000 | 500.0000 | 500.0000 |


## Recorded test output

```text
✔ seeded reproducibility and finite metrics (2.118125ms)
✔ invalid inputs rejected (0.285ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 55.930666

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentMemory-Passport",
  "commit": "3320eab415bbe5da64ad19900168afc8e1651bdb",
  "ref": "main",
  "name": "AgentMemory-Passport",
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
        "Transferred success": 0.74,
        "Random control": 0.51,
        "Imported observations": 100
      },
      {
        "seed": 1002,
        "Transferred success": 0.66,
        "Random control": 0.53,
        "Imported observations": 100
      },
      {
        "seed": 1003,
        "Transferred success": 0.72,
        "Random control": 0.48,
        "Imported observations": 100
      },
      {
        "seed": 1004,
        "Transferred success": 0.67,
        "Random control": 0.53,
        "Imported observations": 100
      },
      {
        "seed": 1005,
        "Transferred success": 0.71,
        "Random control": 0.57,
        "Imported observations": 100
      },
      {
        "seed": 1006,
        "Transferred success": 0.77,
        "Random control": 0.48,
        "Imported observations": 100
      },
      {
        "seed": 1007,
        "Transferred success": 0.79,
        "Random control": 0.59,
        "Imported observations": 100
      },
      {
        "seed": 1008,
        "Transferred success": 0.78,
        "Random control": 0.53,
        "Imported observations": 100
      },
      {
        "seed": 1009,
        "Transferred success": 0.72,
        "Random control": 0.48,
        "Imported observations": 100
      },
      {
        "seed": 1010,
        "Transferred success": 0.76,
        "Random control": 0.55,
        "Imported observations": 100
      },
      {
        "seed": 1011,
        "Transferred success": 0.74,
        "Random control": 0.56,
        "Imported observations": 100
      },
      {
        "seed": 1012,
        "Transferred success": 0.76,
        "Random control": 0.55,
        "Imported observations": 100
      },
      {
        "seed": 1013,
        "Transferred success": 0.82,
        "Random control": 0.6,
        "Imported observations": 100
      },
      {
        "seed": 1014,
        "Transferred success": 0.79,
        "Random control": 0.56,
        "Imported observations": 100
      },
      {
        "seed": 1015,
        "Transferred success": 0.73,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1016,
        "Transferred success": 0.74,
        "Random control": 0.55,
        "Imported observations": 100
      },
      {
        "seed": 1017,
        "Transferred success": 0.75,
        "Random control": 0.47,
        "Imported observations": 100
      },
      {
        "seed": 1018,
        "Transferred success": 0.7,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1019,
        "Transferred success": 0.71,
        "Random control": 0.49,
        "Imported observations": 100
      },
      {
        "seed": 1020,
        "Transferred success": 0.79,
        "Random control": 0.53,
        "Imported observations": 100
      },
      {
        "seed": 1021,
        "Transferred success": 0.81,
        "Random control": 0.52,
        "Imported observations": 100
      },
      {
        "seed": 1022,
        "Transferred success": 0.78,
        "Random control": 0.52,
        "Imported observations": 100
      },
      {
        "seed": 1023,
        "Transferred success": 0.79,
        "Random control": 0.47,
        "Imported observations": 100
      },
      {
        "seed": 1024,
        "Transferred success": 0.77,
        "Random control": 0.61,
        "Imported observations": 100
      },
      {
        "seed": 1025,
        "Transferred success": 0.73,
        "Random control": 0.53,
        "Imported observations": 100
      },
      {
        "seed": 1026,
        "Transferred success": 0.78,
        "Random control": 0.59,
        "Imported observations": 100
      },
      {
        "seed": 1027,
        "Transferred success": 0.75,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1028,
        "Transferred success": 0.68,
        "Random control": 0.41,
        "Imported observations": 100
      },
      {
        "seed": 1029,
        "Transferred success": 0.84,
        "Random control": 0.56,
        "Imported observations": 100
      },
      {
        "seed": 1030,
        "Transferred success": 0.78,
        "Random control": 0.54,
        "Imported observations": 100
      },
      {
        "seed": 1031,
        "Transferred success": 0.68,
        "Random control": 0.47,
        "Imported observations": 100
      },
      {
        "seed": 1032,
        "Transferred success": 0.79,
        "Random control": 0.49,
        "Imported observations": 100
      },
      {
        "seed": 1033,
        "Transferred success": 0.65,
        "Random control": 0.45,
        "Imported observations": 100
      },
      {
        "seed": 1034,
        "Transferred success": 0.79,
        "Random control": 0.61,
        "Imported observations": 100
      },
      {
        "seed": 1035,
        "Transferred success": 0.72,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1036,
        "Transferred success": 0.77,
        "Random control": 0.51,
        "Imported observations": 100
      },
      {
        "seed": 1037,
        "Transferred success": 0.76,
        "Random control": 0.59,
        "Imported observations": 100
      },
      {
        "seed": 1038,
        "Transferred success": 0.65,
        "Random control": 0.42,
        "Imported observations": 100
      },
      {
        "seed": 1039,
        "Transferred success": 0.76,
        "Random control": 0.43,
        "Imported observations": 100
      },
      {
        "seed": 1040,
        "Transferred success": 0.69,
        "Random control": 0.48,
        "Imported observations": 100
      },
      {
        "seed": 1041,
        "Transferred success": 0.69,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1042,
        "Transferred success": 0.75,
        "Random control": 0.51,
        "Imported observations": 100
      },
      {
        "seed": 1043,
        "Transferred success": 0.76,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1044,
        "Transferred success": 0.7,
        "Random control": 0.5,
        "Imported observations": 100
      },
      {
        "seed": 1045,
        "Transferred success": 0.7,
        "Random control": 0.47,
        "Imported observations": 100
      },
      {
        "seed": 1046,
        "Transferred success": 0.74,
        "Random control": 0.47,
        "Imported observations": 100
      },
      {
        "seed": 1047,
        "Transferred success": 0.75,
        "Random control": 0.54,
        "Imported observations": 100
      },
      {
        "seed": 1048,
        "Transferred success": 0.82,
        "Random control": 0.56,
        "Imported observations": 100
      },
      {
        "seed": 1049,
        "Transferred success": 0.86,
        "Random control": 0.56,
        "Imported observations": 100
      },
      {
        "seed": 1050,
        "Transferred success": 0.78,
        "Random control": 0.55,
        "Imported observations": 100
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Transferred success": 0.772,
        "Random control": 0.51,
        "Imported observations": 500
      },
      {
        "seed": 1002,
        "Transferred success": 0.772,
        "Random control": 0.554,
        "Imported observations": 500
      },
      {
        "seed": 1003,
        "Transferred success": 0.76,
        "Random control": 0.528,
        "Imported observations": 500
      },
      {
        "seed": 1004,
        "Transferred success": 0.728,
        "Random control": 0.476,
        "Imported observations": 500
      },
      {
        "seed": 1005,
        "Transferred success": 0.762,
        "Random control": 0.518,
        "Imported observations": 500
      },
      {
        "seed": 1006,
        "Transferred success": 0.758,
        "Random control": 0.502,
        "Imported observations": 500
      },
      {
        "seed": 1007,
        "Transferred success": 0.73,
        "Random control": 0.474,
        "Imported observations": 500
      },
      {
        "seed": 1008,
        "Transferred success": 0.742,
        "Random control": 0.512,
        "Imported observations": 500
      },
      {
        "seed": 1009,
        "Transferred success": 0.776,
        "Random control": 0.518,
        "Imported observations": 500
      },
      {
        "seed": 1010,
        "Transferred success": 0.728,
        "Random control": 0.49,
        "Imported observations": 500
      },
      {
        "seed": 1011,
        "Transferred success": 0.752,
        "Random control": 0.518,
        "Imported observations": 500
      },
      {
        "seed": 1012,
        "Transferred success": 0.764,
        "Random control": 0.558,
        "Imported observations": 500
      },
      {
        "seed": 1013,
        "Transferred success": 0.778,
        "Random control": 0.524,
        "Imported observations": 500
      },
      {
        "seed": 1014,
        "Transferred success": 0.714,
        "Random control": 0.478,
        "Imported observations": 500
      },
      {
        "seed": 1015,
        "Transferred success": 0.744,
        "Random control": 0.49,
        "Imported observations": 500
      },
      {
        "seed": 1016,
        "Transferred success": 0.732,
        "Random control": 0.504,
        "Imported observations": 500
      },
      {
        "seed": 1017,
        "Transferred success": 0.76,
        "Random control": 0.51,
        "Imported observations": 500
      },
      {
        "seed": 1018,
        "Transferred success": 0.726,
        "Random control": 0.516,
        "Imported observations": 500
      },
      {
        "seed": 1019,
        "Transferred success": 0.74,
        "Random control": 0.528,
        "Imported observations": 500
      },
      {
        "seed": 1020,
        "Transferred success": 0.766,
        "Random control": 0.538,
        "Imported observations": 500
      },
      {
        "seed": 1021,
        "Transferred success": 0.758,
        "Random control": 0.516,
        "Imported observations": 500
      },
      {
        "seed": 1022,
        "Transferred success": 0.756,
        "Random control": 0.534,
        "Imported observations": 500
      },
      {
        "seed": 1023,
        "Transferred success": 0.712,
        "Random control": 0.466,
        "Imported observations": 500
      },
      {
        "seed": 1024,
        "Transferred success": 0.742,
        "Random control": 0.518,
        "Imported observations": 500
      },
      {
        "seed": 1025,
        "Transferred success": 0.788,
        "Random control": 0.542,
        "Imported observations": 500
      },
      {
        "seed": 1026,
        "Transferred success": 0.728,
        "Random control": 0.522,
        "Imported observations": 500
      },
      {
        "seed": 1027,
        "Transferred success": 0.738,
        "Random control": 0.508,
        "Imported observations": 500
      },
      {
        "seed": 1028,
        "Transferred success": 0.76,
        "Random control": 0.53,
        "Imported observations": 500
      },
      {
        "seed": 1029,
        "Transferred success": 0.736,
        "Random control": 0.5,
        "Imported observations": 500
      },
      {
        "seed": 1030,
        "Transferred success": 0.744,
        "Random control": 0.52,
        "Imported observations": 500
      },
      {
        "seed": 1031,
        "Transferred success": 0.784,
        "Random control": 0.514,
        "Imported observations": 500
      },
      {
        "seed": 1032,
        "Transferred success": 0.76,
        "Random control": 0.54,
        "Imported observations": 500
      },
      {
        "seed": 1033,
        "Transferred success": 0.726,
        "Random control": 0.526,
        "Imported observations": 500
      },
      {
        "seed": 1034,
        "Transferred success": 0.758,
        "Random control": 0.498,
        "Imported observations": 500
      },
      {
        "seed": 1035,
        "Transferred success": 0.704,
        "Random control": 0.472,
        "Imported observations": 500
      },
      {
        "seed": 1036,
        "Transferred success": 0.754,
        "Random control": 0.502,
        "Imported observations": 500
      },
      {
        "seed": 1037,
        "Transferred success": 0.736,
        "Random control": 0.5,
        "Imported observations": 500
      },
      {
        "seed": 1038,
        "Transferred success": 0.738,
        "Random control": 0.48,
        "Imported observations": 500
      },
      {
        "seed": 1039,
        "Transferred success": 0.756,
        "Random control": 0.518,
        "Imported observations": 500
      },
      {
        "seed": 1040,
        "Transferred success": 0.718,
        "Random control": 0.502,
        "Imported observations": 500
      },
      {
        "seed": 1041,
        "Transferred success": 0.742,
        "Random control": 0.514,
        "Imported observations": 500
      },
      {
        "seed": 1042,
        "Transferred success": 0.732,
        "Random control": 0.508,
        "Imported observations": 500
      },
      {
        "seed": 1043,
        "Transferred success": 0.764,
        "Random control": 0.556,
        "Imported observations": 500
      },
      {
        "seed": 1044,
        "Transferred success": 0.748,
        "Random control": 0.508,
        "Imported observations": 500
      },
      {
        "seed": 1045,
        "Transferred success": 0.72,
        "Random control": 0.486,
        "Imported observations": 500
      },
      {
        "seed": 1046,
        "Transferred success": 0.786,
        "Random control": 0.57,
        "Imported observations": 500
      },
      {
        "seed": 1047,
        "Transferred success": 0.766,
        "Random control": 0.5,
        "Imported observations": 500
      },
      {
        "seed": 1048,
        "Transferred success": 0.768,
        "Random control": 0.532,
        "Imported observations": 500
      },
      {
        "seed": 1049,
        "Transferred success": 0.746,
        "Random control": 0.53,
        "Imported observations": 500
      },
      {
        "seed": 1050,
        "Transferred success": 0.698,
        "Random control": 0.482,
        "Imported observations": 500
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Transferred success": {
        "mean": 0.7474000000000001,
        "min": 0.65,
        "max": 0.86
      },
      "Random control": {
        "mean": 0.5183999999999999,
        "min": 0.41,
        "max": 0.61
      },
      "Imported observations": {
        "mean": 100,
        "min": 100,
        "max": 100
      }
    },
    "rounds_500": {
      "Transferred success": {
        "mean": 0.7474000000000001,
        "min": 0.698,
        "max": 0.788
      },
      "Random control": {
        "mean": 0.5128,
        "min": 0.466,
        "max": 0.57
      },
      "Imported observations": {
        "mean": 500,
        "min": 500,
        "max": 500
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
