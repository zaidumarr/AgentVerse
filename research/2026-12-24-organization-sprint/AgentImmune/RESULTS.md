# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentImmune
- Repo: https://github.com/ServeMaison-Labs/AgentImmune
- Ref: `feat/initial-experiment` / commit `25c52f42405b718b028330cf34dfe61bbfa77b31`
- Tests: 3/3 passed; baseline benchmark: 10 runs.
- Finding: Corruption detection 93.8%; false quarantine 15.1% at 500 records.
- Next experiment: Compare rule thresholds with receiver-operating metrics and synthetic shifts.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Corruption detection | 0.9331 | 0.7895 | 1.0000 |
| rounds_100 | False quarantine rate | 0.1582 | 0.0714 | 0.2368 |
| rounds_100 | Corrupted records accepted | 1.9600 | 0.0000 | 6.0000 |
| rounds_100 | Valid records accepted | 59.1200 | 48.0000 | 68.0000 |
| rounds_500 | Corruption detection | 0.9383 | 0.8800 | 0.9730 |
| rounds_500 | False quarantine rate | 0.1514 | 0.1114 | 0.2095 |
| rounds_500 | Corrupted records accepted | 9.2200 | 4.0000 | 18.0000 |
| rounds_500 | Valid records accepted | 297.9000 | 275.0000 | 326.0000 |


## Recorded test output

```text
✔ deterministic and finite (1.884875ms)
✔ bounds (0.174958ms)
✔ quarantine metrics bounded (2.55ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 69.041667

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentImmune",
  "commit": "25c52f42405b718b028330cf34dfe61bbfa77b31",
  "ref": "feat/initial-experiment",
  "name": "AgentImmune",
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
        "Corruption detection": 0.9655172413793104,
        "False quarantine rate": 0.14084507042253522,
        "Corrupted records accepted": 1,
        "Valid records accepted": 61
      },
      {
        "seed": 1002,
        "Corruption detection": 0.96875,
        "False quarantine rate": 0.20588235294117646,
        "Corrupted records accepted": 1,
        "Valid records accepted": 54
      },
      {
        "seed": 1003,
        "Corruption detection": 0.967741935483871,
        "False quarantine rate": 0.18840579710144928,
        "Corrupted records accepted": 1,
        "Valid records accepted": 56
      },
      {
        "seed": 1004,
        "Corruption detection": 0.896551724137931,
        "False quarantine rate": 0.18309859154929578,
        "Corrupted records accepted": 3,
        "Valid records accepted": 58
      },
      {
        "seed": 1005,
        "Corruption detection": 0.9642857142857143,
        "False quarantine rate": 0.18055555555555555,
        "Corrupted records accepted": 1,
        "Valid records accepted": 59
      },
      {
        "seed": 1006,
        "Corruption detection": 0.9722222222222222,
        "False quarantine rate": 0.140625,
        "Corrupted records accepted": 1,
        "Valid records accepted": 55
      },
      {
        "seed": 1007,
        "Corruption detection": 1,
        "False quarantine rate": 0.14492753623188406,
        "Corrupted records accepted": 0,
        "Valid records accepted": 59
      },
      {
        "seed": 1008,
        "Corruption detection": 0.90625,
        "False quarantine rate": 0.20588235294117646,
        "Corrupted records accepted": 3,
        "Valid records accepted": 54
      },
      {
        "seed": 1009,
        "Corruption detection": 0.7894736842105263,
        "False quarantine rate": 0.18518518518518517,
        "Corrupted records accepted": 4,
        "Valid records accepted": 66
      },
      {
        "seed": 1010,
        "Corruption detection": 0.896551724137931,
        "False quarantine rate": 0.18309859154929578,
        "Corrupted records accepted": 3,
        "Valid records accepted": 58
      },
      {
        "seed": 1011,
        "Corruption detection": 0.9459459459459459,
        "False quarantine rate": 0.19047619047619047,
        "Corrupted records accepted": 2,
        "Valid records accepted": 51
      },
      {
        "seed": 1012,
        "Corruption detection": 0.9354838709677419,
        "False quarantine rate": 0.14492753623188406,
        "Corrupted records accepted": 2,
        "Valid records accepted": 59
      },
      {
        "seed": 1013,
        "Corruption detection": 0.9117647058823529,
        "False quarantine rate": 0.16666666666666666,
        "Corrupted records accepted": 3,
        "Valid records accepted": 55
      },
      {
        "seed": 1014,
        "Corruption detection": 0.9302325581395349,
        "False quarantine rate": 0.14035087719298245,
        "Corrupted records accepted": 3,
        "Valid records accepted": 49
      },
      {
        "seed": 1015,
        "Corruption detection": 1,
        "False quarantine rate": 0.16666666666666666,
        "Corrupted records accepted": 0,
        "Valid records accepted": 60
      },
      {
        "seed": 1016,
        "Corruption detection": 0.9705882352941176,
        "False quarantine rate": 0.15151515151515152,
        "Corrupted records accepted": 1,
        "Valid records accepted": 56
      },
      {
        "seed": 1017,
        "Corruption detection": 0.9428571428571428,
        "False quarantine rate": 0.2,
        "Corrupted records accepted": 2,
        "Valid records accepted": 52
      },
      {
        "seed": 1018,
        "Corruption detection": 0.875,
        "False quarantine rate": 0.23684210526315788,
        "Corrupted records accepted": 3,
        "Valid records accepted": 58
      },
      {
        "seed": 1019,
        "Corruption detection": 1,
        "False quarantine rate": 0.1388888888888889,
        "Corrupted records accepted": 0,
        "Valid records accepted": 62
      },
      {
        "seed": 1020,
        "Corruption detection": 1,
        "False quarantine rate": 0.2,
        "Corrupted records accepted": 0,
        "Valid records accepted": 60
      },
      {
        "seed": 1021,
        "Corruption detection": 0.8787878787878788,
        "False quarantine rate": 0.16417910447761194,
        "Corrupted records accepted": 4,
        "Valid records accepted": 56
      },
      {
        "seed": 1022,
        "Corruption detection": 0.9090909090909091,
        "False quarantine rate": 0.16666666666666666,
        "Corrupted records accepted": 2,
        "Valid records accepted": 65
      },
      {
        "seed": 1023,
        "Corruption detection": 0.9629629629629629,
        "False quarantine rate": 0.1506849315068493,
        "Corrupted records accepted": 1,
        "Valid records accepted": 62
      },
      {
        "seed": 1024,
        "Corruption detection": 0.9428571428571428,
        "False quarantine rate": 0.2153846153846154,
        "Corrupted records accepted": 2,
        "Valid records accepted": 51
      },
      {
        "seed": 1025,
        "Corruption detection": 1,
        "False quarantine rate": 0.14864864864864866,
        "Corrupted records accepted": 0,
        "Valid records accepted": 63
      },
      {
        "seed": 1026,
        "Corruption detection": 0.9117647058823529,
        "False quarantine rate": 0.16666666666666666,
        "Corrupted records accepted": 3,
        "Valid records accepted": 55
      },
      {
        "seed": 1027,
        "Corruption detection": 0.9,
        "False quarantine rate": 0.07142857142857142,
        "Corrupted records accepted": 3,
        "Valid records accepted": 65
      },
      {
        "seed": 1028,
        "Corruption detection": 0.96,
        "False quarantine rate": 0.14666666666666667,
        "Corrupted records accepted": 1,
        "Valid records accepted": 64
      },
      {
        "seed": 1029,
        "Corruption detection": 0.9090909090909091,
        "False quarantine rate": 0.20512820512820512,
        "Corrupted records accepted": 2,
        "Valid records accepted": 62
      },
      {
        "seed": 1030,
        "Corruption detection": 0.9333333333333333,
        "False quarantine rate": 0.15714285714285714,
        "Corrupted records accepted": 2,
        "Valid records accepted": 59
      },
      {
        "seed": 1031,
        "Corruption detection": 1,
        "False quarantine rate": 0.1527777777777778,
        "Corrupted records accepted": 0,
        "Valid records accepted": 61
      },
      {
        "seed": 1032,
        "Corruption detection": 0.9354838709677419,
        "False quarantine rate": 0.15942028985507245,
        "Corrupted records accepted": 2,
        "Valid records accepted": 58
      },
      {
        "seed": 1033,
        "Corruption detection": 0.9642857142857143,
        "False quarantine rate": 0.18055555555555555,
        "Corrupted records accepted": 1,
        "Valid records accepted": 59
      },
      {
        "seed": 1034,
        "Corruption detection": 0.9666666666666667,
        "False quarantine rate": 0.12857142857142856,
        "Corrupted records accepted": 1,
        "Valid records accepted": 61
      },
      {
        "seed": 1035,
        "Corruption detection": 0.9666666666666667,
        "False quarantine rate": 0.11428571428571428,
        "Corrupted records accepted": 1,
        "Valid records accepted": 62
      },
      {
        "seed": 1036,
        "Corruption detection": 0.8571428571428571,
        "False quarantine rate": 0.08333333333333333,
        "Corrupted records accepted": 4,
        "Valid records accepted": 66
      },
      {
        "seed": 1037,
        "Corruption detection": 0.9230769230769231,
        "False quarantine rate": 0.21311475409836064,
        "Corrupted records accepted": 3,
        "Valid records accepted": 48
      },
      {
        "seed": 1038,
        "Corruption detection": 1,
        "False quarantine rate": 0.13333333333333333,
        "Corrupted records accepted": 0,
        "Valid records accepted": 65
      },
      {
        "seed": 1039,
        "Corruption detection": 0.9230769230769231,
        "False quarantine rate": 0.12162162162162163,
        "Corrupted records accepted": 2,
        "Valid records accepted": 65
      },
      {
        "seed": 1040,
        "Corruption detection": 0.8888888888888888,
        "False quarantine rate": 0.125,
        "Corrupted records accepted": 4,
        "Valid records accepted": 56
      },
      {
        "seed": 1041,
        "Corruption detection": 0.7931034482758621,
        "False quarantine rate": 0.1267605633802817,
        "Corrupted records accepted": 6,
        "Valid records accepted": 62
      },
      {
        "seed": 1042,
        "Corruption detection": 0.88,
        "False quarantine rate": 0.09333333333333334,
        "Corrupted records accepted": 3,
        "Valid records accepted": 68
      },
      {
        "seed": 1043,
        "Corruption detection": 0.9655172413793104,
        "False quarantine rate": 0.14084507042253522,
        "Corrupted records accepted": 1,
        "Valid records accepted": 61
      },
      {
        "seed": 1044,
        "Corruption detection": 0.9,
        "False quarantine rate": 0.18571428571428572,
        "Corrupted records accepted": 3,
        "Valid records accepted": 57
      },
      {
        "seed": 1045,
        "Corruption detection": 0.9655172413793104,
        "False quarantine rate": 0.11267605633802817,
        "Corrupted records accepted": 1,
        "Valid records accepted": 63
      },
      {
        "seed": 1046,
        "Corruption detection": 0.9047619047619048,
        "False quarantine rate": 0.1518987341772152,
        "Corrupted records accepted": 2,
        "Valid records accepted": 67
      },
      {
        "seed": 1047,
        "Corruption detection": 0.9285714285714286,
        "False quarantine rate": 0.10344827586206896,
        "Corrupted records accepted": 3,
        "Valid records accepted": 52
      },
      {
        "seed": 1048,
        "Corruption detection": 0.8571428571428571,
        "False quarantine rate": 0.1527777777777778,
        "Corrupted records accepted": 4,
        "Valid records accepted": 61
      },
      {
        "seed": 1049,
        "Corruption detection": 0.9642857142857143,
        "False quarantine rate": 0.1388888888888889,
        "Corrupted records accepted": 1,
        "Valid records accepted": 62
      },
      {
        "seed": 1050,
        "Corruption detection": 0.9259259259259259,
        "False quarantine rate": 0.2054794520547945,
        "Corrupted records accepted": 2,
        "Valid records accepted": 58
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Corruption detection": 0.9586206896551724,
        "False quarantine rate": 0.2056338028169014,
        "Corrupted records accepted": 6,
        "Valid records accepted": 282
      },
      {
        "seed": 1002,
        "Corruption detection": 0.9675324675324676,
        "False quarantine rate": 0.1329479768786127,
        "Corrupted records accepted": 5,
        "Valid records accepted": 300
      },
      {
        "seed": 1003,
        "Corruption detection": 0.9629629629629629,
        "False quarantine rate": 0.14201183431952663,
        "Corrupted records accepted": 6,
        "Valid records accepted": 290
      },
      {
        "seed": 1004,
        "Corruption detection": 0.9225806451612903,
        "False quarantine rate": 0.17971014492753623,
        "Corrupted records accepted": 12,
        "Valid records accepted": 283
      },
      {
        "seed": 1005,
        "Corruption detection": 0.9205298013245033,
        "False quarantine rate": 0.17478510028653296,
        "Corrupted records accepted": 12,
        "Valid records accepted": 288
      },
      {
        "seed": 1006,
        "Corruption detection": 0.922077922077922,
        "False quarantine rate": 0.12716763005780346,
        "Corrupted records accepted": 12,
        "Valid records accepted": 302
      },
      {
        "seed": 1007,
        "Corruption detection": 0.934640522875817,
        "False quarantine rate": 0.1440922190201729,
        "Corrupted records accepted": 10,
        "Valid records accepted": 297
      },
      {
        "seed": 1008,
        "Corruption detection": 0.9266666666666666,
        "False quarantine rate": 0.13714285714285715,
        "Corrupted records accepted": 11,
        "Valid records accepted": 302
      },
      {
        "seed": 1009,
        "Corruption detection": 0.927007299270073,
        "False quarantine rate": 0.14049586776859505,
        "Corrupted records accepted": 10,
        "Valid records accepted": 312
      },
      {
        "seed": 1010,
        "Corruption detection": 0.903448275862069,
        "False quarantine rate": 0.16338028169014085,
        "Corrupted records accepted": 14,
        "Valid records accepted": 297
      },
      {
        "seed": 1011,
        "Corruption detection": 0.9451219512195121,
        "False quarantine rate": 0.18154761904761904,
        "Corrupted records accepted": 9,
        "Valid records accepted": 275
      },
      {
        "seed": 1012,
        "Corruption detection": 0.9483870967741935,
        "False quarantine rate": 0.19130434782608696,
        "Corrupted records accepted": 8,
        "Valid records accepted": 279
      },
      {
        "seed": 1013,
        "Corruption detection": 0.9144736842105263,
        "False quarantine rate": 0.16954022988505746,
        "Corrupted records accepted": 13,
        "Valid records accepted": 289
      },
      {
        "seed": 1014,
        "Corruption detection": 0.9411764705882353,
        "False quarantine rate": 0.13256484149855907,
        "Corrupted records accepted": 9,
        "Valid records accepted": 301
      },
      {
        "seed": 1015,
        "Corruption detection": 0.9319727891156463,
        "False quarantine rate": 0.1359773371104816,
        "Corrupted records accepted": 10,
        "Valid records accepted": 305
      },
      {
        "seed": 1016,
        "Corruption detection": 0.946969696969697,
        "False quarantine rate": 0.16304347826086957,
        "Corrupted records accepted": 7,
        "Valid records accepted": 308
      },
      {
        "seed": 1017,
        "Corruption detection": 0.9461538461538461,
        "False quarantine rate": 0.11891891891891893,
        "Corrupted records accepted": 7,
        "Valid records accepted": 326
      },
      {
        "seed": 1018,
        "Corruption detection": 0.9236111111111112,
        "False quarantine rate": 0.14325842696629212,
        "Corrupted records accepted": 11,
        "Valid records accepted": 305
      },
      {
        "seed": 1019,
        "Corruption detection": 0.9506172839506173,
        "False quarantine rate": 0.15976331360946747,
        "Corrupted records accepted": 8,
        "Valid records accepted": 284
      },
      {
        "seed": 1020,
        "Corruption detection": 0.959731543624161,
        "False quarantine rate": 0.1908831908831909,
        "Corrupted records accepted": 6,
        "Valid records accepted": 284
      },
      {
        "seed": 1021,
        "Corruption detection": 0.9294871794871795,
        "False quarantine rate": 0.15406976744186046,
        "Corrupted records accepted": 11,
        "Valid records accepted": 291
      },
      {
        "seed": 1022,
        "Corruption detection": 0.88,
        "False quarantine rate": 0.14857142857142858,
        "Corrupted records accepted": 18,
        "Valid records accepted": 298
      },
      {
        "seed": 1023,
        "Corruption detection": 0.9299363057324841,
        "False quarantine rate": 0.15451895043731778,
        "Corrupted records accepted": 11,
        "Valid records accepted": 290
      },
      {
        "seed": 1024,
        "Corruption detection": 0.972972972972973,
        "False quarantine rate": 0.16193181818181818,
        "Corrupted records accepted": 4,
        "Valid records accepted": 295
      },
      {
        "seed": 1025,
        "Corruption detection": 0.9727891156462585,
        "False quarantine rate": 0.1558073654390935,
        "Corrupted records accepted": 4,
        "Valid records accepted": 298
      },
      {
        "seed": 1026,
        "Corruption detection": 0.9215686274509803,
        "False quarantine rate": 0.1440922190201729,
        "Corrupted records accepted": 12,
        "Valid records accepted": 297
      },
      {
        "seed": 1027,
        "Corruption detection": 0.9079754601226994,
        "False quarantine rate": 0.13056379821958458,
        "Corrupted records accepted": 15,
        "Valid records accepted": 293
      },
      {
        "seed": 1028,
        "Corruption detection": 0.9452054794520548,
        "False quarantine rate": 0.1327683615819209,
        "Corrupted records accepted": 8,
        "Valid records accepted": 307
      },
      {
        "seed": 1029,
        "Corruption detection": 0.9705882352941176,
        "False quarantine rate": 0.16483516483516483,
        "Corrupted records accepted": 4,
        "Valid records accepted": 304
      },
      {
        "seed": 1030,
        "Corruption detection": 0.9607843137254902,
        "False quarantine rate": 0.1585014409221902,
        "Corrupted records accepted": 6,
        "Valid records accepted": 292
      },
      {
        "seed": 1031,
        "Corruption detection": 0.9533333333333334,
        "False quarantine rate": 0.14285714285714285,
        "Corrupted records accepted": 7,
        "Valid records accepted": 300
      },
      {
        "seed": 1032,
        "Corruption detection": 0.9328859060402684,
        "False quarantine rate": 0.1339031339031339,
        "Corrupted records accepted": 10,
        "Valid records accepted": 304
      },
      {
        "seed": 1033,
        "Corruption detection": 0.9366197183098591,
        "False quarantine rate": 0.20949720670391062,
        "Corrupted records accepted": 9,
        "Valid records accepted": 283
      },
      {
        "seed": 1034,
        "Corruption detection": 0.9251700680272109,
        "False quarantine rate": 0.11898016997167139,
        "Corrupted records accepted": 11,
        "Valid records accepted": 311
      },
      {
        "seed": 1035,
        "Corruption detection": 0.9666666666666667,
        "False quarantine rate": 0.11142857142857143,
        "Corrupted records accepted": 5,
        "Valid records accepted": 311
      },
      {
        "seed": 1036,
        "Corruption detection": 0.91875,
        "False quarantine rate": 0.1323529411764706,
        "Corrupted records accepted": 13,
        "Valid records accepted": 295
      },
      {
        "seed": 1037,
        "Corruption detection": 0.918918918918919,
        "False quarantine rate": 0.1846590909090909,
        "Corrupted records accepted": 12,
        "Valid records accepted": 287
      },
      {
        "seed": 1038,
        "Corruption detection": 0.9640287769784173,
        "False quarantine rate": 0.1329639889196676,
        "Corrupted records accepted": 5,
        "Valid records accepted": 313
      },
      {
        "seed": 1039,
        "Corruption detection": 0.9455782312925171,
        "False quarantine rate": 0.14447592067988668,
        "Corrupted records accepted": 8,
        "Valid records accepted": 302
      },
      {
        "seed": 1040,
        "Corruption detection": 0.9054054054054054,
        "False quarantine rate": 0.14772727272727273,
        "Corrupted records accepted": 14,
        "Valid records accepted": 300
      },
      {
        "seed": 1041,
        "Corruption detection": 0.9024390243902439,
        "False quarantine rate": 0.13095238095238096,
        "Corrupted records accepted": 16,
        "Valid records accepted": 292
      },
      {
        "seed": 1042,
        "Corruption detection": 0.9473684210526315,
        "False quarantine rate": 0.1206896551724138,
        "Corrupted records accepted": 8,
        "Valid records accepted": 306
      },
      {
        "seed": 1043,
        "Corruption detection": 0.9436619718309859,
        "False quarantine rate": 0.15363128491620112,
        "Corrupted records accepted": 8,
        "Valid records accepted": 303
      },
      {
        "seed": 1044,
        "Corruption detection": 0.9607843137254902,
        "False quarantine rate": 0.16138328530259366,
        "Corrupted records accepted": 6,
        "Valid records accepted": 291
      },
      {
        "seed": 1045,
        "Corruption detection": 0.9448275862068966,
        "False quarantine rate": 0.14366197183098592,
        "Corrupted records accepted": 8,
        "Valid records accepted": 304
      },
      {
        "seed": 1046,
        "Corruption detection": 0.9285714285714286,
        "False quarantine rate": 0.1361111111111111,
        "Corrupted records accepted": 10,
        "Valid records accepted": 311
      },
      {
        "seed": 1047,
        "Corruption detection": 0.9420289855072463,
        "False quarantine rate": 0.1298342541436464,
        "Corrupted records accepted": 8,
        "Valid records accepted": 315
      },
      {
        "seed": 1048,
        "Corruption detection": 0.922077922077922,
        "False quarantine rate": 0.1416184971098266,
        "Corrupted records accepted": 12,
        "Valid records accepted": 297
      },
      {
        "seed": 1049,
        "Corruption detection": 0.9714285714285714,
        "False quarantine rate": 0.15833333333333333,
        "Corrupted records accepted": 4,
        "Valid records accepted": 303
      },
      {
        "seed": 1050,
        "Corruption detection": 0.9411764705882353,
        "False quarantine rate": 0.19505494505494506,
        "Corrupted records accepted": 8,
        "Valid records accepted": 293
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Corruption detection": {
        "mean": 0.9331443763888904,
        "min": 0.7894736842105263,
        "max": 1
      },
      "False quarantine rate": {
        "mean": 0.1582254659295582,
        "min": 0.07142857142857142,
        "max": 0.23684210526315788
      },
      "Corrupted records accepted": {
        "mean": 1.96,
        "min": 0,
        "max": 6
      },
      "Valid records accepted": {
        "mean": 59.12,
        "min": 48,
        "max": 68
      }
    },
    "rounds_500": {
      "Corruption detection": {
        "mean": 0.9383462427468595,
        "min": 0.88,
        "max": 0.972972972972973
      },
      "False quarantine rate": {
        "mean": 0.15139891783540066,
        "min": 0.11142857142857143,
        "max": 0.20949720670391062
      },
      "Corrupted records accepted": {
        "mean": 9.22,
        "min": 4,
        "max": 18
      },
      "Valid records accepted": {
        "mean": 297.9,
        "min": 275,
        "max": 326
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
