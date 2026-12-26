# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentTimeMachine
- Repo: https://github.com/ServeMaison-Labs/AgentTimeMachine
- Ref: `feat/initial-experiment` / commit `e1587eabc66a86c7ad788dc55c342a07ea4bf2cc`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Every fresh run showed a -2 balance difference after intervention at both horizons.
- Next experiment: Add nonlinear resource constraints and alternative policies so interventions can have varied downstream effects.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Original final balance | 254.0000 | 218.0000 | 288.0000 |
| rounds_100 | Alternative final balance | 252.0000 | 216.0000 | 286.0000 |
| rounds_100 | Counterfactual difference | -2.0000 | -2.0000 | -2.0000 |
| rounds_100 | Intervention turn | 26.0000 | 26.0000 | 26.0000 |
| rounds_500 | Original final balance | 1246.4000 | 1150.0000 | 1318.0000 |
| rounds_500 | Alternative final balance | 1244.4000 | 1148.0000 | 1316.0000 |
| rounds_500 | Counterfactual difference | -2.0000 | -2.0000 | -2.0000 |
| rounds_500 | Intervention turn | 126.0000 | 126.0000 | 126.0000 |


## Recorded test output

```text
✔ deterministic and finite (2.550833ms)
✔ bounds (0.207042ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 62.557125

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentTimeMachine",
  "commit": "e1587eabc66a86c7ad788dc55c342a07ea4bf2cc",
  "ref": "feat/initial-experiment",
  "name": "AgentTimeMachine",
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
        "Original final balance": 266,
        "Alternative final balance": 264,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1002,
        "Original final balance": 278,
        "Alternative final balance": 276,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1003,
        "Original final balance": 278,
        "Alternative final balance": 276,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1004,
        "Original final balance": 252,
        "Alternative final balance": 250,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1005,
        "Original final balance": 258,
        "Alternative final balance": 256,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1006,
        "Original final balance": 254,
        "Alternative final balance": 252,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1007,
        "Original final balance": 254,
        "Alternative final balance": 252,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1008,
        "Original final balance": 240,
        "Alternative final balance": 238,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1009,
        "Original final balance": 238,
        "Alternative final balance": 236,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1010,
        "Original final balance": 270,
        "Alternative final balance": 268,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1011,
        "Original final balance": 266,
        "Alternative final balance": 264,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1012,
        "Original final balance": 218,
        "Alternative final balance": 216,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1013,
        "Original final balance": 250,
        "Alternative final balance": 248,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1014,
        "Original final balance": 236,
        "Alternative final balance": 234,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1015,
        "Original final balance": 258,
        "Alternative final balance": 256,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1016,
        "Original final balance": 250,
        "Alternative final balance": 248,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1017,
        "Original final balance": 252,
        "Alternative final balance": 250,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1018,
        "Original final balance": 272,
        "Alternative final balance": 270,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1019,
        "Original final balance": 246,
        "Alternative final balance": 244,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1020,
        "Original final balance": 250,
        "Alternative final balance": 248,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1021,
        "Original final balance": 230,
        "Alternative final balance": 228,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1022,
        "Original final balance": 278,
        "Alternative final balance": 276,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1023,
        "Original final balance": 268,
        "Alternative final balance": 266,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1024,
        "Original final balance": 262,
        "Alternative final balance": 260,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1025,
        "Original final balance": 286,
        "Alternative final balance": 284,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1026,
        "Original final balance": 262,
        "Alternative final balance": 260,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1027,
        "Original final balance": 232,
        "Alternative final balance": 230,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1028,
        "Original final balance": 256,
        "Alternative final balance": 254,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1029,
        "Original final balance": 226,
        "Alternative final balance": 224,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1030,
        "Original final balance": 224,
        "Alternative final balance": 222,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1031,
        "Original final balance": 254,
        "Alternative final balance": 252,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1032,
        "Original final balance": 272,
        "Alternative final balance": 270,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1033,
        "Original final balance": 232,
        "Alternative final balance": 230,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1034,
        "Original final balance": 228,
        "Alternative final balance": 226,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1035,
        "Original final balance": 240,
        "Alternative final balance": 238,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1036,
        "Original final balance": 260,
        "Alternative final balance": 258,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1037,
        "Original final balance": 254,
        "Alternative final balance": 252,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1038,
        "Original final balance": 262,
        "Alternative final balance": 260,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1039,
        "Original final balance": 252,
        "Alternative final balance": 250,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1040,
        "Original final balance": 274,
        "Alternative final balance": 272,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1041,
        "Original final balance": 268,
        "Alternative final balance": 266,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1042,
        "Original final balance": 254,
        "Alternative final balance": 252,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1043,
        "Original final balance": 288,
        "Alternative final balance": 286,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1044,
        "Original final balance": 226,
        "Alternative final balance": 224,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1045,
        "Original final balance": 234,
        "Alternative final balance": 232,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1046,
        "Original final balance": 244,
        "Alternative final balance": 242,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1047,
        "Original final balance": 270,
        "Alternative final balance": 268,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1048,
        "Original final balance": 250,
        "Alternative final balance": 248,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1049,
        "Original final balance": 266,
        "Alternative final balance": 264,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      },
      {
        "seed": 1050,
        "Original final balance": 262,
        "Alternative final balance": 260,
        "Counterfactual difference": -2,
        "Intervention turn": 26
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Original final balance": 1222,
        "Alternative final balance": 1220,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1002,
        "Original final balance": 1284,
        "Alternative final balance": 1282,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1003,
        "Original final balance": 1218,
        "Alternative final balance": 1216,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1004,
        "Original final balance": 1242,
        "Alternative final balance": 1240,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1005,
        "Original final balance": 1256,
        "Alternative final balance": 1254,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1006,
        "Original final balance": 1212,
        "Alternative final balance": 1210,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1007,
        "Original final balance": 1262,
        "Alternative final balance": 1260,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1008,
        "Original final balance": 1224,
        "Alternative final balance": 1222,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1009,
        "Original final balance": 1270,
        "Alternative final balance": 1268,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1010,
        "Original final balance": 1226,
        "Alternative final balance": 1224,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1011,
        "Original final balance": 1298,
        "Alternative final balance": 1296,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1012,
        "Original final balance": 1248,
        "Alternative final balance": 1246,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1013,
        "Original final balance": 1256,
        "Alternative final balance": 1254,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1014,
        "Original final balance": 1244,
        "Alternative final balance": 1242,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1015,
        "Original final balance": 1244,
        "Alternative final balance": 1242,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1016,
        "Original final balance": 1214,
        "Alternative final balance": 1212,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1017,
        "Original final balance": 1202,
        "Alternative final balance": 1200,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1018,
        "Original final balance": 1228,
        "Alternative final balance": 1226,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1019,
        "Original final balance": 1256,
        "Alternative final balance": 1254,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1020,
        "Original final balance": 1308,
        "Alternative final balance": 1306,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1021,
        "Original final balance": 1150,
        "Alternative final balance": 1148,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1022,
        "Original final balance": 1298,
        "Alternative final balance": 1296,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1023,
        "Original final balance": 1234,
        "Alternative final balance": 1232,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1024,
        "Original final balance": 1292,
        "Alternative final balance": 1290,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1025,
        "Original final balance": 1280,
        "Alternative final balance": 1278,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1026,
        "Original final balance": 1240,
        "Alternative final balance": 1238,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1027,
        "Original final balance": 1248,
        "Alternative final balance": 1246,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1028,
        "Original final balance": 1298,
        "Alternative final balance": 1296,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1029,
        "Original final balance": 1238,
        "Alternative final balance": 1236,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1030,
        "Original final balance": 1206,
        "Alternative final balance": 1204,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1031,
        "Original final balance": 1194,
        "Alternative final balance": 1192,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1032,
        "Original final balance": 1244,
        "Alternative final balance": 1242,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1033,
        "Original final balance": 1206,
        "Alternative final balance": 1204,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1034,
        "Original final balance": 1236,
        "Alternative final balance": 1234,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1035,
        "Original final balance": 1260,
        "Alternative final balance": 1258,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1036,
        "Original final balance": 1244,
        "Alternative final balance": 1242,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1037,
        "Original final balance": 1274,
        "Alternative final balance": 1272,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1038,
        "Original final balance": 1302,
        "Alternative final balance": 1300,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1039,
        "Original final balance": 1252,
        "Alternative final balance": 1250,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1040,
        "Original final balance": 1252,
        "Alternative final balance": 1250,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1041,
        "Original final balance": 1318,
        "Alternative final balance": 1316,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1042,
        "Original final balance": 1268,
        "Alternative final balance": 1266,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1043,
        "Original final balance": 1290,
        "Alternative final balance": 1288,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1044,
        "Original final balance": 1196,
        "Alternative final balance": 1194,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1045,
        "Original final balance": 1226,
        "Alternative final balance": 1224,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1046,
        "Original final balance": 1200,
        "Alternative final balance": 1198,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1047,
        "Original final balance": 1228,
        "Alternative final balance": 1226,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1048,
        "Original final balance": 1258,
        "Alternative final balance": 1256,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1049,
        "Original final balance": 1198,
        "Alternative final balance": 1196,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      },
      {
        "seed": 1050,
        "Original final balance": 1276,
        "Alternative final balance": 1274,
        "Counterfactual difference": -2,
        "Intervention turn": 126
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Original final balance": {
        "mean": 254,
        "min": 218,
        "max": 288
      },
      "Alternative final balance": {
        "mean": 252,
        "min": 216,
        "max": 286
      },
      "Counterfactual difference": {
        "mean": -2,
        "min": -2,
        "max": -2
      },
      "Intervention turn": {
        "mean": 26,
        "min": 26,
        "max": 26
      }
    },
    "rounds_500": {
      "Original final balance": {
        "mean": 1246.4,
        "min": 1150,
        "max": 1318
      },
      "Alternative final balance": {
        "mean": 1244.4,
        "min": 1148,
        "max": 1316
      },
      "Counterfactual difference": {
        "mean": -2,
        "min": -2,
        "max": -2
      },
      "Intervention turn": {
        "mean": 126,
        "min": 126,
        "max": 126
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
