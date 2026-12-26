# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentPredict
- Repo: https://github.com/ServeMaison-Labs/AgentPredict
- Ref: `feat/initial-experiment` / commit `08b2654bb5708bcd2edf6fff992ceeb137fc359a`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Familiar accuracy 82.2%, unfamiliar accuracy 17.7% at 500 rounds.
- Next experiment: Evaluate uncertainty, change-point detection and adaptation on unseen dynamics.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Familiar accuracy | 0.8080 | 0.3500 | 0.9250 |
| rounds_100 | Unfamiliar accuracy | 0.1740 | 0.0500 | 0.4750 |
| rounds_100 | Familiar Brier loss | 0.1570 | 0.0882 | 0.2414 |
| rounds_100 | Unfamiliar Brier loss | 0.5426 | 0.4287 | 0.7252 |
| rounds_500 | Familiar accuracy | 0.8219 | 0.7700 | 0.8800 |
| rounds_500 | Unfamiliar accuracy | 0.1773 | 0.1300 | 0.2300 |
| rounds_500 | Familiar Brier loss | 0.1471 | 0.1051 | 0.1790 |
| rounds_500 | Unfamiliar Brier loss | 0.5555 | 0.4931 | 0.6528 |


## Recorded test output

```text
✔ deterministic and finite (1.921833ms)
✔ bounds (0.156083ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 57.313084

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentPredict",
  "commit": "08b2654bb5708bcd2edf6fff992ceeb137fc359a",
  "ref": "feat/initial-experiment",
  "name": "AgentPredict",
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
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.13283506343713952,
        "Unfamiliar Brier loss": 0.4967420222991155
      },
      {
        "seed": 1002,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.15364289354267285,
        "Unfamiliar Brier loss": 0.4503632216263437
      },
      {
        "seed": 1003,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.05,
        "Familiar Brier loss": 0.11093517236502763,
        "Unfamiliar Brier loss": 0.6773969474328952
      },
      {
        "seed": 1004,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.165301560338761,
        "Unfamiliar Brier loss": 0.6320749593535391
      },
      {
        "seed": 1005,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.10887099676243658,
        "Unfamiliar Brier loss": 0.5023453217265352
      },
      {
        "seed": 1006,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.25,
        "Familiar Brier loss": 0.1443685602659613,
        "Unfamiliar Brier loss": 0.5216668931544078
      },
      {
        "seed": 1007,
        "Familiar accuracy": 0.75,
        "Unfamiliar accuracy": 0.25,
        "Familiar Brier loss": 0.1889892578125,
        "Unfamiliar Brier loss": 0.4864990234375
      },
      {
        "seed": 1008,
        "Familiar accuracy": 0.775,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.17812500000000003,
        "Unfamiliar Brier loss": 0.503298611111111
      },
      {
        "seed": 1009,
        "Familiar accuracy": 0.75,
        "Unfamiliar accuracy": 0.1,
        "Familiar Brier loss": 0.20576825771630974,
        "Unfamiliar Brier loss": 0.6918567633665031
      },
      {
        "seed": 1010,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.1,
        "Familiar Brier loss": 0.1317402965136291,
        "Unfamiliar Brier loss": 0.6160755995017128
      },
      {
        "seed": 1011,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.10979000657462197,
        "Unfamiliar Brier loss": 0.6275031952662722
      },
      {
        "seed": 1012,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.21281695605498374,
        "Unfamiliar Brier loss": 0.428689846904245
      },
      {
        "seed": 1013,
        "Familiar accuracy": 0.9,
        "Unfamiliar accuracy": 0.05,
        "Familiar Brier loss": 0.104638671875,
        "Unfamiliar Brier loss": 0.55986328125
      },
      {
        "seed": 1014,
        "Familiar accuracy": 0.35,
        "Unfamiliar accuracy": 0.475,
        "Familiar Brier loss": 0.24135999999999994,
        "Unfamiliar Brier loss": 0.4645599999999999
      },
      {
        "seed": 1015,
        "Familiar accuracy": 0.725,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.20534409462136255,
        "Unfamiliar Brier loss": 0.46755099476459805
      },
      {
        "seed": 1016,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.1610667262923436,
        "Unfamiliar Brier loss": 0.5352963940798582
      },
      {
        "seed": 1017,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.12851782796494565,
        "Unfamiliar Brier loss": 0.48082483084040584
      },
      {
        "seed": 1018,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.14577459882968075,
        "Unfamiliar Brier loss": 0.5543227228769527
      },
      {
        "seed": 1019,
        "Familiar accuracy": 0.9,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.09156689072775367,
        "Unfamiliar Brier loss": 0.6515097672838456
      },
      {
        "seed": 1020,
        "Familiar accuracy": 0.725,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.2129342537804076,
        "Unfamiliar Brier loss": 0.600422090729783
      },
      {
        "seed": 1021,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.16283930020095003,
        "Unfamiliar Brier loss": 0.5072185768382911
      },
      {
        "seed": 1022,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.1,
        "Familiar Brier loss": 0.11350986675661998,
        "Unfamiliar Brier loss": 0.7251728790689824
      },
      {
        "seed": 1023,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.16089875997961597,
        "Unfamiliar Brier loss": 0.6036958431410612
      },
      {
        "seed": 1024,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.14413362311260208,
        "Unfamiliar Brier loss": 0.5522172572973374
      },
      {
        "seed": 1025,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.1913882564044902,
        "Unfamiliar Brier loss": 0.4634579796105771
      },
      {
        "seed": 1026,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.075,
        "Familiar Brier loss": 0.1529101241609494,
        "Unfamiliar Brier loss": 0.6951590892989474
      },
      {
        "seed": 1027,
        "Familiar accuracy": 0.9,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.08824469067405363,
        "Unfamiliar Brier loss": 0.49731578947368416
      },
      {
        "seed": 1028,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.1657440315228309,
        "Unfamiliar Brier loss": 0.5228374962748755
      },
      {
        "seed": 1029,
        "Familiar accuracy": 0.775,
        "Unfamiliar accuracy": 0.25,
        "Familiar Brier loss": 0.18978680949380375,
        "Unfamiliar Brier loss": 0.4662360848561226
      },
      {
        "seed": 1030,
        "Familiar accuracy": 0.75,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.1884765625,
        "Unfamiliar Brier loss": 0.5119140625
      },
      {
        "seed": 1031,
        "Familiar accuracy": 0.775,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.179497246166131,
        "Unfamiliar Brier loss": 0.5097310661124873
      },
      {
        "seed": 1032,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.15649139821217734,
        "Unfamiliar Brier loss": 0.48997195985832354
      },
      {
        "seed": 1033,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.1337890625,
        "Unfamiliar Brier loss": 0.4619140625
      },
      {
        "seed": 1034,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.16055627698802424,
        "Unfamiliar Brier loss": 0.5121936181414944
      },
      {
        "seed": 1035,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.1749598255280073,
        "Unfamiliar Brier loss": 0.44372130394857684
      },
      {
        "seed": 1036,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.141,
        "Unfamiliar Brier loss": 0.5215000000000002
      },
      {
        "seed": 1037,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.16027681660899662,
        "Unfamiliar Brier loss": 0.5503494809688582
      },
      {
        "seed": 1038,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.13745983379501395,
        "Unfamiliar Brier loss": 0.43945487500427466
      },
      {
        "seed": 1039,
        "Familiar accuracy": 0.75,
        "Unfamiliar accuracy": 0.2,
        "Familiar Brier loss": 0.19725332262534642,
        "Unfamiliar Brier loss": 0.5903706853111612
      },
      {
        "seed": 1040,
        "Familiar accuracy": 0.875,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.10821229338842983,
        "Unfamiliar Brier loss": 0.5634023760330575
      },
      {
        "seed": 1041,
        "Familiar accuracy": 0.925,
        "Unfamiliar accuracy": 0.1,
        "Familiar Brier loss": 0.14566833263917817,
        "Unfamiliar Brier loss": 0.4760424822990418
      },
      {
        "seed": 1042,
        "Familiar accuracy": 0.9,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.08870110544217684,
        "Unfamiliar Brier loss": 0.6528840702947846
      },
      {
        "seed": 1043,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.13194387148438433,
        "Unfamiliar Brier loss": 0.6021736756533768
      },
      {
        "seed": 1044,
        "Familiar accuracy": 0.7,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.22560203778395055,
        "Unfamiliar Brier loss": 0.5858170915473917
      },
      {
        "seed": 1045,
        "Familiar accuracy": 0.75,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.18446958947148145,
        "Unfamiliar Brier loss": 0.5050583882529773
      },
      {
        "seed": 1046,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.275,
        "Familiar Brier loss": 0.1652777777777778,
        "Unfamiliar Brier loss": 0.5236111111111112
      },
      {
        "seed": 1047,
        "Familiar accuracy": 0.725,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.20340979366953396,
        "Unfamiliar Brier loss": 0.5349346901294955
      },
      {
        "seed": 1048,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.1616252889526162,
        "Unfamiliar Brier loss": 0.585049814579344
      },
      {
        "seed": 1049,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.225,
        "Familiar Brier loss": 0.15157387116846582,
        "Unfamiliar Brier loss": 0.5140173957741527
      },
      {
        "seed": 1050,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.125,
        "Familiar Brier loss": 0.14868810251693135,
        "Unfamiliar Brier loss": 0.5744246498751006
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Familiar accuracy": 0.815,
        "Unfamiliar accuracy": 0.23,
        "Familiar Brier loss": 0.15082526505469604,
        "Unfamiliar Brier loss": 0.5319371813201297
      },
      {
        "seed": 1002,
        "Familiar accuracy": 0.855,
        "Unfamiliar accuracy": 0.165,
        "Familiar Brier loss": 0.12766064856663245,
        "Unfamiliar Brier loss": 0.5779118208451707
      },
      {
        "seed": 1003,
        "Familiar accuracy": 0.82,
        "Unfamiliar accuracy": 0.155,
        "Familiar Brier loss": 0.1463984532920185,
        "Unfamiliar Brier loss": 0.6013634151846989
      },
      {
        "seed": 1004,
        "Familiar accuracy": 0.81,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.1561205794588977,
        "Unfamiliar Brier loss": 0.5232355816725103
      },
      {
        "seed": 1005,
        "Familiar accuracy": 0.815,
        "Unfamiliar accuracy": 0.195,
        "Familiar Brier loss": 0.152185409920197,
        "Unfamiliar Brier loss": 0.5886173945420076
      },
      {
        "seed": 1006,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.195,
        "Familiar Brier loss": 0.14391154513888918,
        "Unfamiliar Brier loss": 0.5371838445216067
      },
      {
        "seed": 1007,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.215,
        "Familiar Brier loss": 0.15968098586751397,
        "Unfamiliar Brier loss": 0.4993137279477191
      },
      {
        "seed": 1008,
        "Familiar accuracy": 0.88,
        "Unfamiliar accuracy": 0.19,
        "Familiar Brier loss": 0.10511869275016336,
        "Unfamiliar Brier loss": 0.578820509997492
      },
      {
        "seed": 1009,
        "Familiar accuracy": 0.8,
        "Unfamiliar accuracy": 0.21,
        "Familiar Brier loss": 0.1616778067677579,
        "Unfamiliar Brier loss": 0.5300173433333163
      },
      {
        "seed": 1010,
        "Familiar accuracy": 0.835,
        "Unfamiliar accuracy": 0.16,
        "Familiar Brier loss": 0.1408526224664579,
        "Unfamiliar Brier loss": 0.5615970865826887
      },
      {
        "seed": 1011,
        "Familiar accuracy": 0.81,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.15442292429363605,
        "Unfamiliar Brier loss": 0.5621932121230453
      },
      {
        "seed": 1012,
        "Familiar accuracy": 0.78,
        "Unfamiliar accuracy": 0.155,
        "Familiar Brier loss": 0.17162216654968784,
        "Unfamiliar Brier loss": 0.5725069861781388
      },
      {
        "seed": 1013,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.13984025637133773,
        "Unfamiliar Brier loss": 0.5270454656643259
      },
      {
        "seed": 1014,
        "Familiar accuracy": 0.835,
        "Unfamiliar accuracy": 0.185,
        "Familiar Brier loss": 0.145831728578491,
        "Unfamiliar Brier loss": 0.5311083829154226
      },
      {
        "seed": 1015,
        "Familiar accuracy": 0.88,
        "Unfamiliar accuracy": 0.18,
        "Familiar Brier loss": 0.11259456781226021,
        "Unfamiliar Brier loss": 0.5270062789964425
      },
      {
        "seed": 1016,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.205,
        "Familiar Brier loss": 0.12942588975694455,
        "Unfamiliar Brier loss": 0.52338556857639
      },
      {
        "seed": 1017,
        "Familiar accuracy": 0.815,
        "Unfamiliar accuracy": 0.205,
        "Familiar Brier loss": 0.1494432549202834,
        "Unfamiliar Brier loss": 0.5437181363439159
      },
      {
        "seed": 1018,
        "Familiar accuracy": 0.81,
        "Unfamiliar accuracy": 0.22,
        "Familiar Brier loss": 0.1539516525927179,
        "Unfamiliar Brier loss": 0.5303972893311589
      },
      {
        "seed": 1019,
        "Familiar accuracy": 0.795,
        "Unfamiliar accuracy": 0.18,
        "Familiar Brier loss": 0.1654370198345566,
        "Unfamiliar Brier loss": 0.5944989320850064
      },
      {
        "seed": 1020,
        "Familiar accuracy": 0.81,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.1532385061103322,
        "Unfamiliar Brier loss": 0.5276370139683194
      },
      {
        "seed": 1021,
        "Familiar accuracy": 0.795,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.16286976509353746,
        "Unfamiliar Brier loss": 0.591809430803572
      },
      {
        "seed": 1022,
        "Familiar accuracy": 0.805,
        "Unfamiliar accuracy": 0.155,
        "Familiar Brier loss": 0.16259700877900168,
        "Unfamiliar Brier loss": 0.6527957200036881
      },
      {
        "seed": 1023,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.1254521188797671,
        "Unfamiliar Brier loss": 0.5495681734271622
      },
      {
        "seed": 1024,
        "Familiar accuracy": 0.86,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.12440263936563487,
        "Unfamiliar Brier loss": 0.5294222029477843
      },
      {
        "seed": 1025,
        "Familiar accuracy": 0.865,
        "Unfamiliar accuracy": 0.195,
        "Familiar Brier loss": 0.12426754405700241,
        "Unfamiliar Brier loss": 0.51062937140155
      },
      {
        "seed": 1026,
        "Familiar accuracy": 0.79,
        "Unfamiliar accuracy": 0.175,
        "Familiar Brier loss": 0.16763954491042138,
        "Unfamiliar Brier loss": 0.540741769441978
      },
      {
        "seed": 1027,
        "Familiar accuracy": 0.81,
        "Unfamiliar accuracy": 0.21,
        "Familiar Brier loss": 0.15582015722631504,
        "Unfamiliar Brier loss": 0.5286350043645419
      },
      {
        "seed": 1028,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.215,
        "Familiar Brier loss": 0.14342939953191153,
        "Unfamiliar Brier loss": 0.49311120949966986
      },
      {
        "seed": 1029,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.14082689482693728,
        "Unfamiliar Brier loss": 0.600386456069636
      },
      {
        "seed": 1030,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.19,
        "Familiar Brier loss": 0.1437550593604726,
        "Unfamiliar Brier loss": 0.5320169697911293
      },
      {
        "seed": 1031,
        "Familiar accuracy": 0.785,
        "Unfamiliar accuracy": 0.16,
        "Familiar Brier loss": 0.1687950138504154,
        "Unfamiliar Brier loss": 0.530637119113572
      },
      {
        "seed": 1032,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.16,
        "Familiar Brier loss": 0.1462691647885177,
        "Unfamiliar Brier loss": 0.560910165634155
      },
      {
        "seed": 1033,
        "Familiar accuracy": 0.77,
        "Unfamiliar accuracy": 0.135,
        "Familiar Brier loss": 0.17896316247087082,
        "Unfamiliar Brier loss": 0.5823108526498828
      },
      {
        "seed": 1034,
        "Familiar accuracy": 0.85,
        "Unfamiliar accuracy": 0.13,
        "Familiar Brier loss": 0.12832027930807752,
        "Unfamiliar Brier loss": 0.5736329418658017
      },
      {
        "seed": 1035,
        "Familiar accuracy": 0.835,
        "Unfamiliar accuracy": 0.185,
        "Familiar Brier loss": 0.13943541672337312,
        "Unfamiliar Brier loss": 0.5163342741426097
      },
      {
        "seed": 1036,
        "Familiar accuracy": 0.78,
        "Unfamiliar accuracy": 0.22,
        "Familiar Brier loss": 0.17802666974453676,
        "Unfamiliar Brier loss": 0.5855472453062502
      },
      {
        "seed": 1037,
        "Familiar accuracy": 0.82,
        "Unfamiliar accuracy": 0.18,
        "Familiar Brier loss": 0.1483614685663429,
        "Unfamiliar Brier loss": 0.5553627381690239
      },
      {
        "seed": 1038,
        "Familiar accuracy": 0.775,
        "Unfamiliar accuracy": 0.165,
        "Familiar Brier loss": 0.1781101212504063,
        "Unfamiliar Brier loss": 0.5604443902079411
      },
      {
        "seed": 1039,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.145,
        "Familiar Brier loss": 0.14154787346385367,
        "Unfamiliar Brier loss": 0.5480291809043417
      },
      {
        "seed": 1040,
        "Familiar accuracy": 0.86,
        "Unfamiliar accuracy": 0.16,
        "Familiar Brier loss": 0.1211234792899408,
        "Unfamiliar Brier loss": 0.5988216804733744
      },
      {
        "seed": 1041,
        "Familiar accuracy": 0.87,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.11449185165915143,
        "Unfamiliar Brier loss": 0.608542304023588
      },
      {
        "seed": 1042,
        "Familiar accuracy": 0.825,
        "Unfamiliar accuracy": 0.17,
        "Familiar Brier loss": 0.1446736691683098,
        "Unfamiliar Brier loss": 0.6133555697091627
      },
      {
        "seed": 1043,
        "Familiar accuracy": 0.835,
        "Unfamiliar accuracy": 0.155,
        "Familiar Brier loss": 0.1378975429057786,
        "Unfamiliar Brier loss": 0.543134863066832
      },
      {
        "seed": 1044,
        "Familiar accuracy": 0.805,
        "Unfamiliar accuracy": 0.16,
        "Familiar Brier loss": 0.15582297281109483,
        "Unfamiliar Brier loss": 0.5111954818445392
      },
      {
        "seed": 1045,
        "Familiar accuracy": 0.855,
        "Unfamiliar accuracy": 0.195,
        "Familiar Brier loss": 0.12703459805057388,
        "Unfamiliar Brier loss": 0.5143587761937087
      },
      {
        "seed": 1046,
        "Familiar accuracy": 0.805,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.15874158301912952,
        "Unfamiliar Brier loss": 0.6154927820832187
      },
      {
        "seed": 1047,
        "Familiar accuracy": 0.83,
        "Unfamiliar accuracy": 0.185,
        "Familiar Brier loss": 0.1394842797767431,
        "Unfamiliar Brier loss": 0.5380264781411488
      },
      {
        "seed": 1048,
        "Familiar accuracy": 0.785,
        "Unfamiliar accuracy": 0.205,
        "Familiar Brier loss": 0.17053826524044538,
        "Unfamiliar Brier loss": 0.541093716666885
      },
      {
        "seed": 1049,
        "Familiar accuracy": 0.805,
        "Unfamiliar accuracy": 0.15,
        "Familiar Brier loss": 0.15647016110827555,
        "Unfamiliar Brier loss": 0.5930921145922364
      },
      {
        "seed": 1050,
        "Familiar accuracy": 0.815,
        "Unfamiliar accuracy": 0.155,
        "Familiar Brier loss": 0.15077421988808312,
        "Unfamiliar Brier loss": 0.5845044064275386
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Familiar accuracy": {
        "mean": 0.8080000000000002,
        "min": 0.35,
        "max": 0.925
      },
      "Unfamiliar accuracy": {
        "mean": 0.17400000000000004,
        "min": 0.05,
        "max": 0.475
      },
      "Familiar Brier loss": {
        "mean": 0.15697549914000153,
        "min": 0.08824469067405363,
        "max": 0.24135999999999994
      },
      "Unfamiliar Brier loss": {
        "mean": 0.5426142068552102,
        "min": 0.428689846904245,
        "max": 0.7251728790689824
      }
    },
    "rounds_500": {
      "Familiar accuracy": {
        "mean": 0.8218999999999997,
        "min": 0.77,
        "max": 0.88
      },
      "Unfamiliar accuracy": {
        "mean": 0.1773,
        "min": 0.13,
        "max": 0.23
      },
      "Familiar Brier loss": {
        "mean": 0.14712363802436787,
        "min": 0.10511869275016336,
        "max": 0.17896316247087082
      },
      "Unfamiliar Brier loss": {
        "mean": 0.5554687712219205,
        "min": 0.49311120949966986,
        "max": 0.6527957200036881
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
