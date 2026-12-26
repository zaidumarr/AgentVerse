# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentTrust
- Repo: https://github.com/ServeMaison-Labs/AgentTrust
- Ref: `feat/initial-experiment` / commit `f2d9f732cbaf3f102a8c60d0bb0a3b3bf2f0eb95`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Brier loss 0.171 versus 0.250 neutral at 500 trials.
- Next experiment: Test shifting source reliability and calibration under mixed-quality evidence.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Predictive Brier loss | 0.1812 | 0.1406 | 0.2381 |
| rounds_100 | Neutral baseline loss | 0.2500 | 0.2500 | 0.2500 |
| rounds_100 | Classification accuracy | 0.7496 | 0.6200 | 0.8200 |
| rounds_500 | Predictive Brier loss | 0.1711 | 0.1453 | 0.1992 |
| rounds_500 | Neutral baseline loss | 0.2500 | 0.2500 | 0.2500 |
| rounds_500 | Classification accuracy | 0.7643 | 0.7120 | 0.8200 |


## Recorded test output

```text
✔ deterministic and finite (2.0955ms)
✔ bounds (0.169917ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 55.7675

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentTrust",
  "commit": "f2d9f732cbaf3f102a8c60d0bb0a3b3bf2f0eb95",
  "ref": "feat/initial-experiment",
  "name": "AgentTrust",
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
        "Predictive Brier loss": 0.18492714356567772,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1002,
        "Predictive Brier loss": 0.15642920862731377,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1003,
        "Predictive Brier loss": 0.17524821571476534,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.78
      },
      {
        "seed": 1004,
        "Predictive Brier loss": 0.19338716648189014,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1005,
        "Predictive Brier loss": 0.18140389578203236,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1006,
        "Predictive Brier loss": 0.1406652705212703,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.82
      },
      {
        "seed": 1007,
        "Predictive Brier loss": 0.19208373466229267,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1008,
        "Predictive Brier loss": 0.17169979801007884,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1009,
        "Predictive Brier loss": 0.19846768984877103,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.72
      },
      {
        "seed": 1010,
        "Predictive Brier loss": 0.1406130900603247,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.79
      },
      {
        "seed": 1011,
        "Predictive Brier loss": 0.16855096051588933,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1012,
        "Predictive Brier loss": 0.1790849762921446,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.79
      },
      {
        "seed": 1013,
        "Predictive Brier loss": 0.15953055050340473,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.81
      },
      {
        "seed": 1014,
        "Predictive Brier loss": 0.1937836662359229,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1015,
        "Predictive Brier loss": 0.20565954203835266,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.7
      },
      {
        "seed": 1016,
        "Predictive Brier loss": 0.19968612761973503,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.73
      },
      {
        "seed": 1017,
        "Predictive Brier loss": 0.14840920962684054,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1018,
        "Predictive Brier loss": 0.1480339523271882,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1019,
        "Predictive Brier loss": 0.17462998487348538,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1020,
        "Predictive Brier loss": 0.2113052191605857,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.67
      },
      {
        "seed": 1021,
        "Predictive Brier loss": 0.1911329085039081,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.66
      },
      {
        "seed": 1022,
        "Predictive Brier loss": 0.1451477160808987,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.8
      },
      {
        "seed": 1023,
        "Predictive Brier loss": 0.1845151285344757,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.78
      },
      {
        "seed": 1024,
        "Predictive Brier loss": 0.17875454961827786,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1025,
        "Predictive Brier loss": 0.19226953450227635,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1026,
        "Predictive Brier loss": 0.16120535767733243,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.81
      },
      {
        "seed": 1027,
        "Predictive Brier loss": 0.16764003225980037,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.8
      },
      {
        "seed": 1028,
        "Predictive Brier loss": 0.20447422434081627,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.73
      },
      {
        "seed": 1029,
        "Predictive Brier loss": 0.19742775507613655,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1030,
        "Predictive Brier loss": 0.18484978840856947,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.72
      },
      {
        "seed": 1031,
        "Predictive Brier loss": 0.20817876187736148,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.68
      },
      {
        "seed": 1032,
        "Predictive Brier loss": 0.16495908608004003,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.79
      },
      {
        "seed": 1033,
        "Predictive Brier loss": 0.22897973862812443,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.62
      },
      {
        "seed": 1034,
        "Predictive Brier loss": 0.17551460609723285,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1035,
        "Predictive Brier loss": 0.18203352968722228,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1036,
        "Predictive Brier loss": 0.1553494158007336,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.81
      },
      {
        "seed": 1037,
        "Predictive Brier loss": 0.18475876506600927,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1038,
        "Predictive Brier loss": 0.1896206299362273,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1039,
        "Predictive Brier loss": 0.1881609212313585,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1040,
        "Predictive Brier loss": 0.1609159478359608,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.78
      },
      {
        "seed": 1041,
        "Predictive Brier loss": 0.20164770791096856,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.69
      },
      {
        "seed": 1042,
        "Predictive Brier loss": 0.17096345478543548,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1043,
        "Predictive Brier loss": 0.19450509326554832,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.72
      },
      {
        "seed": 1044,
        "Predictive Brier loss": 0.17655037438239696,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1045,
        "Predictive Brier loss": 0.185171159425758,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.72
      },
      {
        "seed": 1046,
        "Predictive Brier loss": 0.23805030783313783,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.65
      },
      {
        "seed": 1047,
        "Predictive Brier loss": 0.1835403149481315,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1048,
        "Predictive Brier loss": 0.1844950241491253,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1049,
        "Predictive Brier loss": 0.1724339640913512,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.78
      },
      {
        "seed": 1050,
        "Predictive Brier loss": 0.18533622678273168,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Predictive Brier loss": 0.16475396295945652,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.782
      },
      {
        "seed": 1002,
        "Predictive Brier loss": 0.175959920684537,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1003,
        "Predictive Brier loss": 0.17269421745735378,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.768
      },
      {
        "seed": 1004,
        "Predictive Brier loss": 0.18149907182157388,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.744
      },
      {
        "seed": 1005,
        "Predictive Brier loss": 0.16811695232303966,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.754
      },
      {
        "seed": 1006,
        "Predictive Brier loss": 0.1602744721124333,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.782
      },
      {
        "seed": 1007,
        "Predictive Brier loss": 0.17525897154653494,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.756
      },
      {
        "seed": 1008,
        "Predictive Brier loss": 0.16286569259639058,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.762
      },
      {
        "seed": 1009,
        "Predictive Brier loss": 0.17150052642794392,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1010,
        "Predictive Brier loss": 0.16688398227403178,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.766
      },
      {
        "seed": 1011,
        "Predictive Brier loss": 0.16765301273922364,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1012,
        "Predictive Brier loss": 0.1620833172104816,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.794
      },
      {
        "seed": 1013,
        "Predictive Brier loss": 0.1656291301539519,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.772
      },
      {
        "seed": 1014,
        "Predictive Brier loss": 0.17020680035505487,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1015,
        "Predictive Brier loss": 0.18611378187161373,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.736
      },
      {
        "seed": 1016,
        "Predictive Brier loss": 0.17547791246762193,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.764
      },
      {
        "seed": 1017,
        "Predictive Brier loss": 0.1814165072462655,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.734
      },
      {
        "seed": 1018,
        "Predictive Brier loss": 0.15826227249952365,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.778
      },
      {
        "seed": 1019,
        "Predictive Brier loss": 0.17400154835788517,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.762
      },
      {
        "seed": 1020,
        "Predictive Brier loss": 0.17254016213713144,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1021,
        "Predictive Brier loss": 0.17240940280345984,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.752
      },
      {
        "seed": 1022,
        "Predictive Brier loss": 0.16559595948534084,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.776
      },
      {
        "seed": 1023,
        "Predictive Brier loss": 0.16919535054038173,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.77
      },
      {
        "seed": 1024,
        "Predictive Brier loss": 0.1703433302306097,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.752
      },
      {
        "seed": 1025,
        "Predictive Brier loss": 0.17739988304370835,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.754
      },
      {
        "seed": 1026,
        "Predictive Brier loss": 0.16570823745914434,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.774
      },
      {
        "seed": 1027,
        "Predictive Brier loss": 0.14528065122114509,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.82
      },
      {
        "seed": 1028,
        "Predictive Brier loss": 0.17360740507108477,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.766
      },
      {
        "seed": 1029,
        "Predictive Brier loss": 0.17196902195462022,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.756
      },
      {
        "seed": 1030,
        "Predictive Brier loss": 0.1751557946531155,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1031,
        "Predictive Brier loss": 0.18382569091227724,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1032,
        "Predictive Brier loss": 0.15672869226712785,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.8
      },
      {
        "seed": 1033,
        "Predictive Brier loss": 0.17011943128800025,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1034,
        "Predictive Brier loss": 0.16046332996125698,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.792
      },
      {
        "seed": 1035,
        "Predictive Brier loss": 0.1738741602142113,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.762
      },
      {
        "seed": 1036,
        "Predictive Brier loss": 0.150579250777276,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.794
      },
      {
        "seed": 1037,
        "Predictive Brier loss": 0.1766086015082561,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.752
      },
      {
        "seed": 1038,
        "Predictive Brier loss": 0.17632157869568327,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1039,
        "Predictive Brier loss": 0.18418446730705829,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.74
      },
      {
        "seed": 1040,
        "Predictive Brier loss": 0.15931066988165765,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.782
      },
      {
        "seed": 1041,
        "Predictive Brier loss": 0.16220112061135605,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.784
      },
      {
        "seed": 1042,
        "Predictive Brier loss": 0.165814621253335,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.776
      },
      {
        "seed": 1043,
        "Predictive Brier loss": 0.180965787851211,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.758
      },
      {
        "seed": 1044,
        "Predictive Brier loss": 0.17845073445493578,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.75
      },
      {
        "seed": 1045,
        "Predictive Brier loss": 0.17750354791993656,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.762
      },
      {
        "seed": 1046,
        "Predictive Brier loss": 0.1992491270502756,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.712
      },
      {
        "seed": 1047,
        "Predictive Brier loss": 0.17723232573392034,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1048,
        "Predictive Brier loss": 0.16853675274440924,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.776
      },
      {
        "seed": 1049,
        "Predictive Brier loss": 0.1739771142583355,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      },
      {
        "seed": 1050,
        "Predictive Brier loss": 0.17802413190233404,
        "Neutral baseline loss": 0.25,
        "Classification accuracy": 0.76
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Predictive Brier loss": {
        "mean": 0.18124362854570628,
        "min": 0.1406130900603247,
        "max": 0.23805030783313783
      },
      "Neutral baseline loss": {
        "mean": 0.25,
        "min": 0.25,
        "max": 0.25
      },
      "Classification accuracy": {
        "mean": 0.7495999999999999,
        "min": 0.62,
        "max": 0.82
      }
    },
    "rounds_500": {
      "Predictive Brier loss": {
        "mean": 0.17107656776595026,
        "min": 0.14528065122114509,
        "max": 0.1992491270502756
      },
      "Neutral baseline loss": {
        "mean": 0.25,
        "min": 0.25,
        "max": 0.25
      },
      "Classification accuracy": {
        "mean": 0.7642800000000003,
        "min": 0.712,
        "max": 0.82
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
