# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentVerse
- Repo: https://github.com/zaidumarr/AgentVerse
- Ref: `main` / commit `bf7070571e4b146568df8909dd15dba8a1db6e49`
- Tests: 9/9 passed; baseline benchmark: 10 runs.
- Finding: The cooperation hint produced identical measured outcomes in all 50 matched seeds.
- Next experiment: Add controlled sharing-opportunity scenarios and compare cooperation incentives against a no-sharing baseline.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| cooperation_hint_0 | meanScore | 17.9400 | 11.6667 | 25.6667 |
| cooperation_hint_0 | foodShared | 0.3000 | 0.0000 | 3.0000 |
| cooperation_hint_0 | pacts | 1.4400 | 0.0000 | 3.0000 |
| cooperation_hint_0 | marketTrades | 16.8800 | 9.0000 | 21.0000 |
| cooperation_hint_1 | meanScore | 17.9400 | 11.6667 | 25.6667 |
| cooperation_hint_1 | foodShared | 0.3000 | 0.0000 | 3.0000 |
| cooperation_hint_1 | pacts | 1.4400 | 0.0000 | 3.0000 |
| cooperation_hint_1 | marketTrades | 16.8800 | 9.0000 | 21.0000 |


## Recorded test output

```text
✔ 20 seeded simulations preserve invariants (1274.458958ms)
✔ invalid actions do not consume turns (0.565625ms)
✔ replay links preserve the starting world and its mode (0.372041ms)
✔ invalid replay parameters fall back; local file paths are never shared (0.1285ms)
✔ explainable decisions are isolated snapshots; food gifts balance globally (335.09775ms)
✔ market conserves credits and refuses invalid sale (8.692958ms)
✔ portable cooperation hint is bounded and optional (0.147542ms)
✔ portable profile schema roundtrip and rejects invalid values (0.36275ms)
✔ replay restores exact seeded state for play and watch (25.729958ms)
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1702.010875

```

## Recorded fresh sweep

```json
{
  "repo": "zaidumarr/AgentVerse",
  "commit": "bf7070571e4b146568df8909dd15dba8a1db6e49",
  "ref": "main",
  "name": "AgentVerse",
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
    "cooperation_hint_0": [
      {
        "seed": 1001,
        "meanScore": 18.666666666666668,
        "foodShared": 3,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1002,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 13
      },
      {
        "seed": 1003,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1004,
        "meanScore": 14.666666666666666,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 17
      },
      {
        "seed": 1005,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1006,
        "meanScore": 18.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1007,
        "meanScore": 16,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 19
      },
      {
        "seed": 1008,
        "meanScore": 25.666666666666668,
        "foodShared": 1,
        "pacts": 2,
        "marketTrades": 18
      },
      {
        "seed": 1009,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 13
      },
      {
        "seed": 1010,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 17
      },
      {
        "seed": 1011,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 19
      },
      {
        "seed": 1012,
        "meanScore": 17.333333333333332,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 15
      },
      {
        "seed": 1013,
        "meanScore": 22.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1014,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 20
      },
      {
        "seed": 1015,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 12
      },
      {
        "seed": 1016,
        "meanScore": 20.666666666666668,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1017,
        "meanScore": 11.666666666666666,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 19
      },
      {
        "seed": 1018,
        "meanScore": 23.333333333333332,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 15
      },
      {
        "seed": 1019,
        "meanScore": 14,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 20
      },
      {
        "seed": 1020,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 21
      },
      {
        "seed": 1021,
        "meanScore": 22.333333333333332,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 9
      },
      {
        "seed": 1022,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1023,
        "meanScore": 12,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 18
      },
      {
        "seed": 1024,
        "meanScore": 18.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 14
      },
      {
        "seed": 1025,
        "meanScore": 15.666666666666666,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 14
      },
      {
        "seed": 1026,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 15
      },
      {
        "seed": 1027,
        "meanScore": 18.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 21
      },
      {
        "seed": 1028,
        "meanScore": 20.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 17
      },
      {
        "seed": 1029,
        "meanScore": 13,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1030,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 11
      },
      {
        "seed": 1031,
        "meanScore": 22.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 17
      },
      {
        "seed": 1032,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1033,
        "meanScore": 20.333333333333332,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 15
      },
      {
        "seed": 1034,
        "meanScore": 16.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 16
      },
      {
        "seed": 1035,
        "meanScore": 17,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 13
      },
      {
        "seed": 1036,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 21
      },
      {
        "seed": 1037,
        "meanScore": 21.333333333333332,
        "foodShared": 0,
        "pacts": 3,
        "marketTrades": 15
      },
      {
        "seed": 1038,
        "meanScore": 16.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1039,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 3,
        "marketTrades": 16
      },
      {
        "seed": 1040,
        "meanScore": 20.666666666666668,
        "foodShared": 2,
        "pacts": 3,
        "marketTrades": 13
      },
      {
        "seed": 1041,
        "meanScore": 16.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1042,
        "meanScore": 17.666666666666668,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 20
      },
      {
        "seed": 1043,
        "meanScore": 15.333333333333334,
        "foodShared": 2,
        "pacts": 1,
        "marketTrades": 17
      },
      {
        "seed": 1044,
        "meanScore": 18.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 20
      },
      {
        "seed": 1045,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1046,
        "meanScore": 16.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1047,
        "meanScore": 15,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1048,
        "meanScore": 17.666666666666668,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 14
      },
      {
        "seed": 1049,
        "meanScore": 13.333333333333334,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1050,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      }
    ],
    "cooperation_hint_1": [
      {
        "seed": 1001,
        "meanScore": 18.666666666666668,
        "foodShared": 3,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1002,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 13
      },
      {
        "seed": 1003,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1004,
        "meanScore": 14.666666666666666,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 17
      },
      {
        "seed": 1005,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1006,
        "meanScore": 18.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1007,
        "meanScore": 16,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 19
      },
      {
        "seed": 1008,
        "meanScore": 25.666666666666668,
        "foodShared": 1,
        "pacts": 2,
        "marketTrades": 18
      },
      {
        "seed": 1009,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 13
      },
      {
        "seed": 1010,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 17
      },
      {
        "seed": 1011,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 19
      },
      {
        "seed": 1012,
        "meanScore": 17.333333333333332,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 15
      },
      {
        "seed": 1013,
        "meanScore": 22.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1014,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 20
      },
      {
        "seed": 1015,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 12
      },
      {
        "seed": 1016,
        "meanScore": 20.666666666666668,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1017,
        "meanScore": 11.666666666666666,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 19
      },
      {
        "seed": 1018,
        "meanScore": 23.333333333333332,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 15
      },
      {
        "seed": 1019,
        "meanScore": 14,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 20
      },
      {
        "seed": 1020,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 21
      },
      {
        "seed": 1021,
        "meanScore": 22.333333333333332,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 9
      },
      {
        "seed": 1022,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1023,
        "meanScore": 12,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 18
      },
      {
        "seed": 1024,
        "meanScore": 18.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 14
      },
      {
        "seed": 1025,
        "meanScore": 15.666666666666666,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 14
      },
      {
        "seed": 1026,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 15
      },
      {
        "seed": 1027,
        "meanScore": 18.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 21
      },
      {
        "seed": 1028,
        "meanScore": 20.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 17
      },
      {
        "seed": 1029,
        "meanScore": 13,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1030,
        "meanScore": 22,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 11
      },
      {
        "seed": 1031,
        "meanScore": 22.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 17
      },
      {
        "seed": 1032,
        "meanScore": 14.333333333333334,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 16
      },
      {
        "seed": 1033,
        "meanScore": 20.333333333333332,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 15
      },
      {
        "seed": 1034,
        "meanScore": 16.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 16
      },
      {
        "seed": 1035,
        "meanScore": 17,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 13
      },
      {
        "seed": 1036,
        "meanScore": 17.333333333333332,
        "foodShared": 0,
        "pacts": 0,
        "marketTrades": 21
      },
      {
        "seed": 1037,
        "meanScore": 21.333333333333332,
        "foodShared": 0,
        "pacts": 3,
        "marketTrades": 15
      },
      {
        "seed": 1038,
        "meanScore": 16.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1039,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 3,
        "marketTrades": 16
      },
      {
        "seed": 1040,
        "meanScore": 20.666666666666668,
        "foodShared": 2,
        "pacts": 3,
        "marketTrades": 13
      },
      {
        "seed": 1041,
        "meanScore": 16.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1042,
        "meanScore": 17.666666666666668,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 20
      },
      {
        "seed": 1043,
        "meanScore": 15.333333333333334,
        "foodShared": 2,
        "pacts": 1,
        "marketTrades": 17
      },
      {
        "seed": 1044,
        "meanScore": 18.333333333333332,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 20
      },
      {
        "seed": 1045,
        "meanScore": 17.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1046,
        "meanScore": 16.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      },
      {
        "seed": 1047,
        "meanScore": 15,
        "foodShared": 0,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1048,
        "meanScore": 17.666666666666668,
        "foodShared": 1,
        "pacts": 3,
        "marketTrades": 14
      },
      {
        "seed": 1049,
        "meanScore": 13.333333333333334,
        "foodShared": 1,
        "pacts": 1,
        "marketTrades": 18
      },
      {
        "seed": 1050,
        "meanScore": 19.666666666666668,
        "foodShared": 0,
        "pacts": 2,
        "marketTrades": 19
      }
    ]
  },
  "summary": {
    "cooperation_hint_0": {
      "meanScore": {
        "mean": 17.94,
        "min": 11.666666666666666,
        "max": 25.666666666666668
      },
      "foodShared": {
        "mean": 0.3,
        "min": 0,
        "max": 3
      },
      "pacts": {
        "mean": 1.44,
        "min": 0,
        "max": 3
      },
      "marketTrades": {
        "mean": 16.88,
        "min": 9,
        "max": 21
      }
    },
    "cooperation_hint_1": {
      "meanScore": {
        "mean": 17.94,
        "min": 11.666666666666666,
        "max": 25.666666666666668
      },
      "foodShared": {
        "mean": 0.3,
        "min": 0,
        "max": 3
      },
      "pacts": {
        "mean": 1.44,
        "min": 0,
        "max": 3
      },
      "marketTrades": {
        "mean": 16.88,
        "min": 9,
        "max": 21
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
