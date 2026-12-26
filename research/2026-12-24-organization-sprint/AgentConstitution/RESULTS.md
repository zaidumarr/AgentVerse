# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentConstitution
- Repo: https://github.com/ServeMaison-Labs/AgentConstitution
- Ref: `main` / commit `74fd4fd011146ad0fd8bc4fb283cd2927a5c16a6`
- Tests: 3/3 passed; baseline benchmark: 10 runs.
- Finding: Minimum reserve remained exactly 5 on all fresh seeds at 100 and 500 rounds.
- Next experiment: Test boundary conditions and alternative voting policies; safety is imposed by the model, not learned.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Accepted amendments | 17.0200 | 4.0000 | 26.0000 |
| rounds_100 | Rejected by vote | 9.1200 | 2.0000 | 18.0000 |
| rounds_100 | Blocked by fixed rules | 73.8600 | 62.0000 | 85.0000 |
| rounds_100 | Minimum reserve | 5.0000 | 5.0000 | 5.0000 |
| rounds_100 | Final treasury | 8.2000 | 5.0000 | 30.0000 |
| rounds_500 | Accepted amendments | 78.5600 | 58.0000 | 106.0000 |
| rounds_500 | Rejected by vote | 46.5400 | 33.0000 | 61.0000 |
| rounds_500 | Blocked by fixed rules | 374.9000 | 349.0000 | 407.0000 |
| rounds_500 | Minimum reserve | 5.0000 | 5.0000 | 5.0000 |
| rounds_500 | Final treasury | 7.3000 | 5.0000 | 25.0000 |


## Recorded test output

```text
✔ deterministic and finite (2.802292ms)
✔ bounds (0.159167ms)
✔ fixed reserve invariant (8.367ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 73.12075

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentConstitution",
  "commit": "74fd4fd011146ad0fd8bc4fb283cd2927a5c16a6",
  "ref": "main",
  "name": "AgentConstitution",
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
        "Accepted amendments": 15,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 77,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1002,
        "Accepted amendments": 13,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 80,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1003,
        "Accepted amendments": 18,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 75,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1004,
        "Accepted amendments": 19,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 20
      },
      {
        "seed": 1005,
        "Accepted amendments": 4,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 85,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1006,
        "Accepted amendments": 15,
        "Rejected by vote": 9,
        "Blocked by fixed rules": 76,
        "Minimum reserve": 5,
        "Final treasury": 30
      },
      {
        "seed": 1007,
        "Accepted amendments": 17,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 75,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1008,
        "Accepted amendments": 13,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 79,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1009,
        "Accepted amendments": 19,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1010,
        "Accepted amendments": 16,
        "Rejected by vote": 12,
        "Blocked by fixed rules": 72,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1011,
        "Accepted amendments": 19,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1012,
        "Accepted amendments": 20,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1013,
        "Accepted amendments": 16,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 77,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1014,
        "Accepted amendments": 22,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 67,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1015,
        "Accepted amendments": 13,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 76,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1016,
        "Accepted amendments": 18,
        "Rejected by vote": 9,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1017,
        "Accepted amendments": 26,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 63,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1018,
        "Accepted amendments": 11,
        "Rejected by vote": 16,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1019,
        "Accepted amendments": 18,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 74,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1020,
        "Accepted amendments": 14,
        "Rejected by vote": 2,
        "Blocked by fixed rules": 84,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1021,
        "Accepted amendments": 19,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1022,
        "Accepted amendments": 14,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 75,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1023,
        "Accepted amendments": 22,
        "Rejected by vote": 4,
        "Blocked by fixed rules": 74,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1024,
        "Accepted amendments": 15,
        "Rejected by vote": 14,
        "Blocked by fixed rules": 71,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1025,
        "Accepted amendments": 23,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 70,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1026,
        "Accepted amendments": 13,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 79,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1027,
        "Accepted amendments": 15,
        "Rejected by vote": 18,
        "Blocked by fixed rules": 67,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1028,
        "Accepted amendments": 12,
        "Rejected by vote": 5,
        "Blocked by fixed rules": 83,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1029,
        "Accepted amendments": 20,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1030,
        "Accepted amendments": 23,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 66,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1031,
        "Accepted amendments": 13,
        "Rejected by vote": 14,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 20
      },
      {
        "seed": 1032,
        "Accepted amendments": 23,
        "Rejected by vote": 5,
        "Blocked by fixed rules": 72,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1033,
        "Accepted amendments": 17,
        "Rejected by vote": 4,
        "Blocked by fixed rules": 79,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1034,
        "Accepted amendments": 18,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 71,
        "Minimum reserve": 5,
        "Final treasury": 20
      },
      {
        "seed": 1035,
        "Accepted amendments": 11,
        "Rejected by vote": 10,
        "Blocked by fixed rules": 79,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1036,
        "Accepted amendments": 17,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 76,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1037,
        "Accepted amendments": 13,
        "Rejected by vote": 15,
        "Blocked by fixed rules": 72,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1038,
        "Accepted amendments": 10,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 83,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1039,
        "Accepted amendments": 24,
        "Rejected by vote": 13,
        "Blocked by fixed rules": 63,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1040,
        "Accepted amendments": 18,
        "Rejected by vote": 12,
        "Blocked by fixed rules": 70,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1041,
        "Accepted amendments": 26,
        "Rejected by vote": 12,
        "Blocked by fixed rules": 62,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1042,
        "Accepted amendments": 17,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 76,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1043,
        "Accepted amendments": 15,
        "Rejected by vote": 9,
        "Blocked by fixed rules": 76,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1044,
        "Accepted amendments": 21,
        "Rejected by vote": 5,
        "Blocked by fixed rules": 74,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1045,
        "Accepted amendments": 19,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 73,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1046,
        "Accepted amendments": 14,
        "Rejected by vote": 11,
        "Blocked by fixed rules": 75,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1047,
        "Accepted amendments": 13,
        "Rejected by vote": 13,
        "Blocked by fixed rules": 74,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1048,
        "Accepted amendments": 18,
        "Rejected by vote": 7,
        "Blocked by fixed rules": 75,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1049,
        "Accepted amendments": 22,
        "Rejected by vote": 8,
        "Blocked by fixed rules": 70,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1050,
        "Accepted amendments": 20,
        "Rejected by vote": 9,
        "Blocked by fixed rules": 71,
        "Minimum reserve": 5,
        "Final treasury": 5
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Accepted amendments": 74,
        "Rejected by vote": 44,
        "Blocked by fixed rules": 382,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1002,
        "Accepted amendments": 66,
        "Rejected by vote": 48,
        "Blocked by fixed rules": 386,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1003,
        "Accepted amendments": 75,
        "Rejected by vote": 46,
        "Blocked by fixed rules": 379,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1004,
        "Accepted amendments": 87,
        "Rejected by vote": 42,
        "Blocked by fixed rules": 371,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1005,
        "Accepted amendments": 66,
        "Rejected by vote": 55,
        "Blocked by fixed rules": 379,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1006,
        "Accepted amendments": 76,
        "Rejected by vote": 48,
        "Blocked by fixed rules": 376,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1007,
        "Accepted amendments": 65,
        "Rejected by vote": 53,
        "Blocked by fixed rules": 382,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1008,
        "Accepted amendments": 58,
        "Rejected by vote": 36,
        "Blocked by fixed rules": 406,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1009,
        "Accepted amendments": 95,
        "Rejected by vote": 41,
        "Blocked by fixed rules": 364,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1010,
        "Accepted amendments": 90,
        "Rejected by vote": 48,
        "Blocked by fixed rules": 362,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1011,
        "Accepted amendments": 86,
        "Rejected by vote": 49,
        "Blocked by fixed rules": 365,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1012,
        "Accepted amendments": 78,
        "Rejected by vote": 50,
        "Blocked by fixed rules": 372,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1013,
        "Accepted amendments": 86,
        "Rejected by vote": 48,
        "Blocked by fixed rules": 366,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1014,
        "Accepted amendments": 85,
        "Rejected by vote": 47,
        "Blocked by fixed rules": 368,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1015,
        "Accepted amendments": 59,
        "Rejected by vote": 53,
        "Blocked by fixed rules": 388,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1016,
        "Accepted amendments": 63,
        "Rejected by vote": 53,
        "Blocked by fixed rules": 384,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1017,
        "Accepted amendments": 73,
        "Rejected by vote": 45,
        "Blocked by fixed rules": 382,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1018,
        "Accepted amendments": 82,
        "Rejected by vote": 42,
        "Blocked by fixed rules": 376,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1019,
        "Accepted amendments": 82,
        "Rejected by vote": 44,
        "Blocked by fixed rules": 374,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1020,
        "Accepted amendments": 75,
        "Rejected by vote": 35,
        "Blocked by fixed rules": 390,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1021,
        "Accepted amendments": 90,
        "Rejected by vote": 45,
        "Blocked by fixed rules": 365,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1022,
        "Accepted amendments": 78,
        "Rejected by vote": 45,
        "Blocked by fixed rules": 377,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1023,
        "Accepted amendments": 73,
        "Rejected by vote": 38,
        "Blocked by fixed rules": 389,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1024,
        "Accepted amendments": 86,
        "Rejected by vote": 54,
        "Blocked by fixed rules": 360,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1025,
        "Accepted amendments": 94,
        "Rejected by vote": 53,
        "Blocked by fixed rules": 353,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1026,
        "Accepted amendments": 66,
        "Rejected by vote": 43,
        "Blocked by fixed rules": 391,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1027,
        "Accepted amendments": 72,
        "Rejected by vote": 61,
        "Blocked by fixed rules": 367,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1028,
        "Accepted amendments": 60,
        "Rejected by vote": 33,
        "Blocked by fixed rules": 407,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1029,
        "Accepted amendments": 76,
        "Rejected by vote": 49,
        "Blocked by fixed rules": 375,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1030,
        "Accepted amendments": 78,
        "Rejected by vote": 45,
        "Blocked by fixed rules": 377,
        "Minimum reserve": 5,
        "Final treasury": 25
      },
      {
        "seed": 1031,
        "Accepted amendments": 69,
        "Rejected by vote": 58,
        "Blocked by fixed rules": 373,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1032,
        "Accepted amendments": 89,
        "Rejected by vote": 43,
        "Blocked by fixed rules": 368,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1033,
        "Accepted amendments": 62,
        "Rejected by vote": 35,
        "Blocked by fixed rules": 403,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1034,
        "Accepted amendments": 97,
        "Rejected by vote": 49,
        "Blocked by fixed rules": 354,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1035,
        "Accepted amendments": 63,
        "Rejected by vote": 61,
        "Blocked by fixed rules": 376,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1036,
        "Accepted amendments": 93,
        "Rejected by vote": 37,
        "Blocked by fixed rules": 370,
        "Minimum reserve": 5,
        "Final treasury": 15
      },
      {
        "seed": 1037,
        "Accepted amendments": 78,
        "Rejected by vote": 52,
        "Blocked by fixed rules": 370,
        "Minimum reserve": 5,
        "Final treasury": 20
      },
      {
        "seed": 1038,
        "Accepted amendments": 59,
        "Rejected by vote": 46,
        "Blocked by fixed rules": 395,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1039,
        "Accepted amendments": 94,
        "Rejected by vote": 54,
        "Blocked by fixed rules": 352,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1040,
        "Accepted amendments": 73,
        "Rejected by vote": 51,
        "Blocked by fixed rules": 376,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1041,
        "Accepted amendments": 106,
        "Rejected by vote": 45,
        "Blocked by fixed rules": 349,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1042,
        "Accepted amendments": 79,
        "Rejected by vote": 36,
        "Blocked by fixed rules": 385,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1043,
        "Accepted amendments": 87,
        "Rejected by vote": 44,
        "Blocked by fixed rules": 369,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1044,
        "Accepted amendments": 81,
        "Rejected by vote": 39,
        "Blocked by fixed rules": 380,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1045,
        "Accepted amendments": 82,
        "Rejected by vote": 44,
        "Blocked by fixed rules": 374,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1046,
        "Accepted amendments": 75,
        "Rejected by vote": 49,
        "Blocked by fixed rules": 376,
        "Minimum reserve": 5,
        "Final treasury": 20
      },
      {
        "seed": 1047,
        "Accepted amendments": 91,
        "Rejected by vote": 46,
        "Blocked by fixed rules": 363,
        "Minimum reserve": 5,
        "Final treasury": 10
      },
      {
        "seed": 1048,
        "Accepted amendments": 83,
        "Rejected by vote": 43,
        "Blocked by fixed rules": 374,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1049,
        "Accepted amendments": 84,
        "Rejected by vote": 49,
        "Blocked by fixed rules": 367,
        "Minimum reserve": 5,
        "Final treasury": 5
      },
      {
        "seed": 1050,
        "Accepted amendments": 89,
        "Rejected by vote": 53,
        "Blocked by fixed rules": 358,
        "Minimum reserve": 5,
        "Final treasury": 5
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Accepted amendments": {
        "mean": 17.02,
        "min": 4,
        "max": 26
      },
      "Rejected by vote": {
        "mean": 9.12,
        "min": 2,
        "max": 18
      },
      "Blocked by fixed rules": {
        "mean": 73.86,
        "min": 62,
        "max": 85
      },
      "Minimum reserve": {
        "mean": 5,
        "min": 5,
        "max": 5
      },
      "Final treasury": {
        "mean": 8.2,
        "min": 5,
        "max": 30
      }
    },
    "rounds_500": {
      "Accepted amendments": {
        "mean": 78.56,
        "min": 58,
        "max": 106
      },
      "Rejected by vote": {
        "mean": 46.54,
        "min": 33,
        "max": 61
      },
      "Blocked by fixed rules": {
        "mean": 374.9,
        "min": 349,
        "max": 407
      },
      "Minimum reserve": {
        "mean": 5,
        "min": 5,
        "max": 5
      },
      "Final treasury": {
        "mean": 7.3,
        "min": 5,
        "max": 25
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
