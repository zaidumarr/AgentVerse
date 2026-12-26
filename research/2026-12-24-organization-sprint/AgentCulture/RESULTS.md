# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentCulture
- Repo: https://github.com/ServeMaison-Labs/AgentCulture
- Ref: `feat/initial-experiment` / commit `52a3907ab35dd749f607a630429816f0f27b1ab1`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Within-group agreement reached 66.6%, versus 27.1% across groups at 500 rounds.
- Next experiment: Vary migration and convention mutation rates, and compare fully mixed populations.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Within-group agreement | 0.4511 | 0.3125 | 0.6589 |
| rounds_100 | Cross-group agreement | 0.2537 | 0.1146 | 0.4062 |
| rounds_100 | Agreement gap | 0.1974 | 0.0482 | 0.4505 |
| rounds_500 | Within-group agreement | 0.6661 | 0.4792 | 0.8828 |
| rounds_500 | Cross-group agreement | 0.2715 | 0.0677 | 0.8802 |
| rounds_500 | Agreement gap | 0.3946 | 0.0026 | 0.6979 |


## Recorded test output

```text
✔ deterministic and finite (7.690125ms)
✔ bounds (0.184542ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 86.2895

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentCulture",
  "commit": "52a3907ab35dd749f607a630429816f0f27b1ab1",
  "ref": "feat/initial-experiment",
  "name": "AgentCulture",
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
        "Within-group agreement": 0.578125,
        "Cross-group agreement": 0.25651041666666663,
        "Agreement gap": 0.32161458333333337
      },
      {
        "seed": 1002,
        "Within-group agreement": 0.3932291666666667,
        "Cross-group agreement": 0.3072916666666667,
        "Agreement gap": 0.0859375
      },
      {
        "seed": 1003,
        "Within-group agreement": 0.53125,
        "Cross-group agreement": 0.3723958333333333,
        "Agreement gap": 0.15885416666666669
      },
      {
        "seed": 1004,
        "Within-group agreement": 0.4401041666666667,
        "Cross-group agreement": 0.36197916666666663,
        "Agreement gap": 0.07812500000000006
      },
      {
        "seed": 1005,
        "Within-group agreement": 0.3854166666666667,
        "Cross-group agreement": 0.33723958333333337,
        "Agreement gap": 0.048177083333333315
      },
      {
        "seed": 1006,
        "Within-group agreement": 0.5260416666666666,
        "Cross-group agreement": 0.18750000000000003,
        "Agreement gap": 0.33854166666666663
      },
      {
        "seed": 1007,
        "Within-group agreement": 0.5052083333333334,
        "Cross-group agreement": 0.2604166666666667,
        "Agreement gap": 0.24479166666666669
      },
      {
        "seed": 1008,
        "Within-group agreement": 0.3723958333333333,
        "Cross-group agreement": 0.19401041666666666,
        "Agreement gap": 0.17838541666666666
      },
      {
        "seed": 1009,
        "Within-group agreement": 0.3854166666666667,
        "Cross-group agreement": 0.23828125,
        "Agreement gap": 0.14713541666666669
      },
      {
        "seed": 1010,
        "Within-group agreement": 0.4453125,
        "Cross-group agreement": 0.2890625,
        "Agreement gap": 0.15625
      },
      {
        "seed": 1011,
        "Within-group agreement": 0.4817708333333333,
        "Cross-group agreement": 0.17838541666666669,
        "Agreement gap": 0.30338541666666663
      },
      {
        "seed": 1012,
        "Within-group agreement": 0.4192708333333333,
        "Cross-group agreement": 0.3151041666666667,
        "Agreement gap": 0.10416666666666663
      },
      {
        "seed": 1013,
        "Within-group agreement": 0.5989583333333334,
        "Cross-group agreement": 0.19661458333333334,
        "Agreement gap": 0.40234375
      },
      {
        "seed": 1014,
        "Within-group agreement": 0.46875,
        "Cross-group agreement": 0.33203125,
        "Agreement gap": 0.13671875
      },
      {
        "seed": 1015,
        "Within-group agreement": 0.4609375,
        "Cross-group agreement": 0.14713541666666669,
        "Agreement gap": 0.3138020833333333
      },
      {
        "seed": 1016,
        "Within-group agreement": 0.4713541666666667,
        "Cross-group agreement": 0.2890625,
        "Agreement gap": 0.18229166666666669
      },
      {
        "seed": 1017,
        "Within-group agreement": 0.421875,
        "Cross-group agreement": 0.20052083333333334,
        "Agreement gap": 0.22135416666666666
      },
      {
        "seed": 1018,
        "Within-group agreement": 0.4817708333333333,
        "Cross-group agreement": 0.3307291666666667,
        "Agreement gap": 0.15104166666666663
      },
      {
        "seed": 1019,
        "Within-group agreement": 0.4322916666666667,
        "Cross-group agreement": 0.23828125,
        "Agreement gap": 0.19401041666666669
      },
      {
        "seed": 1020,
        "Within-group agreement": 0.5052083333333334,
        "Cross-group agreement": 0.2513020833333333,
        "Agreement gap": 0.25390625000000006
      },
      {
        "seed": 1021,
        "Within-group agreement": 0.3880208333333333,
        "Cross-group agreement": 0.26302083333333337,
        "Agreement gap": 0.12499999999999994
      },
      {
        "seed": 1022,
        "Within-group agreement": 0.3619791666666667,
        "Cross-group agreement": 0.20703125,
        "Agreement gap": 0.15494791666666669
      },
      {
        "seed": 1023,
        "Within-group agreement": 0.4713541666666667,
        "Cross-group agreement": 0.30078125,
        "Agreement gap": 0.17057291666666669
      },
      {
        "seed": 1024,
        "Within-group agreement": 0.4895833333333333,
        "Cross-group agreement": 0.17057291666666666,
        "Agreement gap": 0.31901041666666663
      },
      {
        "seed": 1025,
        "Within-group agreement": 0.4713541666666667,
        "Cross-group agreement": 0.2916666666666667,
        "Agreement gap": 0.1796875
      },
      {
        "seed": 1026,
        "Within-group agreement": 0.6588541666666666,
        "Cross-group agreement": 0.40625,
        "Agreement gap": 0.25260416666666663
      },
      {
        "seed": 1027,
        "Within-group agreement": 0.4036458333333333,
        "Cross-group agreement": 0.22135416666666669,
        "Agreement gap": 0.18229166666666663
      },
      {
        "seed": 1028,
        "Within-group agreement": 0.3671875,
        "Cross-group agreement": 0.25,
        "Agreement gap": 0.1171875
      },
      {
        "seed": 1029,
        "Within-group agreement": 0.5130208333333334,
        "Cross-group agreement": 0.27083333333333337,
        "Agreement gap": 0.2421875
      },
      {
        "seed": 1030,
        "Within-group agreement": 0.4973958333333333,
        "Cross-group agreement": 0.2786458333333333,
        "Agreement gap": 0.21875
      },
      {
        "seed": 1031,
        "Within-group agreement": 0.40625,
        "Cross-group agreement": 0.27734375,
        "Agreement gap": 0.12890625
      },
      {
        "seed": 1032,
        "Within-group agreement": 0.3958333333333333,
        "Cross-group agreement": 0.31640625,
        "Agreement gap": 0.07942708333333331
      },
      {
        "seed": 1033,
        "Within-group agreement": 0.46875,
        "Cross-group agreement": 0.21875,
        "Agreement gap": 0.25
      },
      {
        "seed": 1034,
        "Within-group agreement": 0.5651041666666666,
        "Cross-group agreement": 0.11458333333333333,
        "Agreement gap": 0.4505208333333333
      },
      {
        "seed": 1035,
        "Within-group agreement": 0.4322916666666667,
        "Cross-group agreement": 0.18880208333333331,
        "Agreement gap": 0.24348958333333337
      },
      {
        "seed": 1036,
        "Within-group agreement": 0.3125,
        "Cross-group agreement": 0.24088541666666666,
        "Agreement gap": 0.07161458333333334
      },
      {
        "seed": 1037,
        "Within-group agreement": 0.4427083333333333,
        "Cross-group agreement": 0.21223958333333334,
        "Agreement gap": 0.23046874999999997
      },
      {
        "seed": 1038,
        "Within-group agreement": 0.4973958333333333,
        "Cross-group agreement": 0.15885416666666666,
        "Agreement gap": 0.33854166666666663
      },
      {
        "seed": 1039,
        "Within-group agreement": 0.4010416666666667,
        "Cross-group agreement": 0.3072916666666667,
        "Agreement gap": 0.09375
      },
      {
        "seed": 1040,
        "Within-group agreement": 0.4583333333333333,
        "Cross-group agreement": 0.24088541666666663,
        "Agreement gap": 0.21744791666666669
      },
      {
        "seed": 1041,
        "Within-group agreement": 0.4453125,
        "Cross-group agreement": 0.3151041666666667,
        "Agreement gap": 0.13020833333333331
      },
      {
        "seed": 1042,
        "Within-group agreement": 0.4583333333333333,
        "Cross-group agreement": 0.2760416666666667,
        "Agreement gap": 0.18229166666666663
      },
      {
        "seed": 1043,
        "Within-group agreement": 0.4583333333333333,
        "Cross-group agreement": 0.27473958333333337,
        "Agreement gap": 0.18359374999999994
      },
      {
        "seed": 1044,
        "Within-group agreement": 0.4244791666666667,
        "Cross-group agreement": 0.18359375,
        "Agreement gap": 0.24088541666666669
      },
      {
        "seed": 1045,
        "Within-group agreement": 0.3489583333333333,
        "Cross-group agreement": 0.24869791666666669,
        "Agreement gap": 0.10026041666666663
      },
      {
        "seed": 1046,
        "Within-group agreement": 0.4635416666666667,
        "Cross-group agreement": 0.21875,
        "Agreement gap": 0.24479166666666669
      },
      {
        "seed": 1047,
        "Within-group agreement": 0.3489583333333333,
        "Cross-group agreement": 0.21484375,
        "Agreement gap": 0.13411458333333331
      },
      {
        "seed": 1048,
        "Within-group agreement": 0.3515625,
        "Cross-group agreement": 0.20572916666666666,
        "Agreement gap": 0.14583333333333334
      },
      {
        "seed": 1049,
        "Within-group agreement": 0.4296875,
        "Cross-group agreement": 0.3567708333333333,
        "Agreement gap": 0.07291666666666669
      },
      {
        "seed": 1050,
        "Within-group agreement": 0.5182291666666666,
        "Cross-group agreement": 0.171875,
        "Agreement gap": 0.34635416666666663
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Within-group agreement": 0.71875,
        "Cross-group agreement": 0.28125,
        "Agreement gap": 0.4375
      },
      {
        "seed": 1002,
        "Within-group agreement": 0.5026041666666666,
        "Cross-group agreement": 0.48697916666666674,
        "Agreement gap": 0.015624999999999889
      },
      {
        "seed": 1003,
        "Within-group agreement": 0.7317708333333334,
        "Cross-group agreement": 0.17447916666666666,
        "Agreement gap": 0.5572916666666667
      },
      {
        "seed": 1004,
        "Within-group agreement": 0.8046875,
        "Cross-group agreement": 0.32552083333333337,
        "Agreement gap": 0.47916666666666663
      },
      {
        "seed": 1005,
        "Within-group agreement": 0.5078125,
        "Cross-group agreement": 0.21614583333333334,
        "Agreement gap": 0.29166666666666663
      },
      {
        "seed": 1006,
        "Within-group agreement": 0.765625,
        "Cross-group agreement": 0.06770833333333333,
        "Agreement gap": 0.6979166666666666
      },
      {
        "seed": 1007,
        "Within-group agreement": 0.7161458333333334,
        "Cross-group agreement": 0.6171875,
        "Agreement gap": 0.09895833333333337
      },
      {
        "seed": 1008,
        "Within-group agreement": 0.7578125,
        "Cross-group agreement": 0.17708333333333334,
        "Agreement gap": 0.5807291666666666
      },
      {
        "seed": 1009,
        "Within-group agreement": 0.7239583333333334,
        "Cross-group agreement": 0.27734375,
        "Agreement gap": 0.44661458333333337
      },
      {
        "seed": 1010,
        "Within-group agreement": 0.7317708333333334,
        "Cross-group agreement": 0.16145833333333331,
        "Agreement gap": 0.5703125
      },
      {
        "seed": 1011,
        "Within-group agreement": 0.6276041666666666,
        "Cross-group agreement": 0.08333333333333334,
        "Agreement gap": 0.5442708333333333
      },
      {
        "seed": 1012,
        "Within-group agreement": 0.6328125,
        "Cross-group agreement": 0.23177083333333331,
        "Agreement gap": 0.4010416666666667
      },
      {
        "seed": 1013,
        "Within-group agreement": 0.484375,
        "Cross-group agreement": 0.24869791666666669,
        "Agreement gap": 0.23567708333333331
      },
      {
        "seed": 1014,
        "Within-group agreement": 0.4791666666666667,
        "Cross-group agreement": 0.17057291666666666,
        "Agreement gap": 0.30859375
      },
      {
        "seed": 1015,
        "Within-group agreement": 0.796875,
        "Cross-group agreement": 0.10286458333333333,
        "Agreement gap": 0.6940104166666666
      },
      {
        "seed": 1016,
        "Within-group agreement": 0.8046875,
        "Cross-group agreement": 0.125,
        "Agreement gap": 0.6796875
      },
      {
        "seed": 1017,
        "Within-group agreement": 0.546875,
        "Cross-group agreement": 0.2890625,
        "Agreement gap": 0.2578125
      },
      {
        "seed": 1018,
        "Within-group agreement": 0.515625,
        "Cross-group agreement": 0.16666666666666666,
        "Agreement gap": 0.34895833333333337
      },
      {
        "seed": 1019,
        "Within-group agreement": 0.6666666666666666,
        "Cross-group agreement": 0.4375,
        "Agreement gap": 0.22916666666666663
      },
      {
        "seed": 1020,
        "Within-group agreement": 0.6692708333333334,
        "Cross-group agreement": 0.16666666666666666,
        "Agreement gap": 0.5026041666666667
      },
      {
        "seed": 1021,
        "Within-group agreement": 0.859375,
        "Cross-group agreement": 0.43359375,
        "Agreement gap": 0.42578125
      },
      {
        "seed": 1022,
        "Within-group agreement": 0.625,
        "Cross-group agreement": 0.0859375,
        "Agreement gap": 0.5390625
      },
      {
        "seed": 1023,
        "Within-group agreement": 0.4817708333333333,
        "Cross-group agreement": 0.3098958333333333,
        "Agreement gap": 0.171875
      },
      {
        "seed": 1024,
        "Within-group agreement": 0.671875,
        "Cross-group agreement": 0.18359375,
        "Agreement gap": 0.48828125
      },
      {
        "seed": 1025,
        "Within-group agreement": 0.6822916666666666,
        "Cross-group agreement": 0.27734375,
        "Agreement gap": 0.40494791666666663
      },
      {
        "seed": 1026,
        "Within-group agreement": 0.75,
        "Cross-group agreement": 0.31770833333333337,
        "Agreement gap": 0.43229166666666663
      },
      {
        "seed": 1027,
        "Within-group agreement": 0.6432291666666666,
        "Cross-group agreement": 0.4765625,
        "Agreement gap": 0.16666666666666663
      },
      {
        "seed": 1028,
        "Within-group agreement": 0.6979166666666666,
        "Cross-group agreement": 0.13411458333333331,
        "Agreement gap": 0.5638020833333333
      },
      {
        "seed": 1029,
        "Within-group agreement": 0.8020833333333334,
        "Cross-group agreement": 0.7604166666666667,
        "Agreement gap": 0.04166666666666663
      },
      {
        "seed": 1030,
        "Within-group agreement": 0.7552083333333334,
        "Cross-group agreement": 0.6888020833333334,
        "Agreement gap": 0.06640625
      },
      {
        "seed": 1031,
        "Within-group agreement": 0.765625,
        "Cross-group agreement": 0.13671875,
        "Agreement gap": 0.62890625
      },
      {
        "seed": 1032,
        "Within-group agreement": 0.5494791666666666,
        "Cross-group agreement": 0.265625,
        "Agreement gap": 0.28385416666666663
      },
      {
        "seed": 1033,
        "Within-group agreement": 0.6692708333333334,
        "Cross-group agreement": 0.15625,
        "Agreement gap": 0.5130208333333334
      },
      {
        "seed": 1034,
        "Within-group agreement": 0.7317708333333334,
        "Cross-group agreement": 0.078125,
        "Agreement gap": 0.6536458333333334
      },
      {
        "seed": 1035,
        "Within-group agreement": 0.6666666666666666,
        "Cross-group agreement": 0.20703125000000003,
        "Agreement gap": 0.45963541666666663
      },
      {
        "seed": 1036,
        "Within-group agreement": 0.78125,
        "Cross-group agreement": 0.2643229166666667,
        "Agreement gap": 0.5169270833333333
      },
      {
        "seed": 1037,
        "Within-group agreement": 0.6328125,
        "Cross-group agreement": 0.3046875,
        "Agreement gap": 0.328125
      },
      {
        "seed": 1038,
        "Within-group agreement": 0.6770833333333334,
        "Cross-group agreement": 0.15625,
        "Agreement gap": 0.5208333333333334
      },
      {
        "seed": 1039,
        "Within-group agreement": 0.5234375,
        "Cross-group agreement": 0.4739583333333333,
        "Agreement gap": 0.049479166666666685
      },
      {
        "seed": 1040,
        "Within-group agreement": 0.7109375,
        "Cross-group agreement": 0.26302083333333337,
        "Agreement gap": 0.44791666666666663
      },
      {
        "seed": 1041,
        "Within-group agreement": 0.8828125,
        "Cross-group agreement": 0.8802083333333333,
        "Agreement gap": 0.0026041666666667407
      },
      {
        "seed": 1042,
        "Within-group agreement": 0.5833333333333334,
        "Cross-group agreement": 0.20052083333333331,
        "Agreement gap": 0.38281250000000006
      },
      {
        "seed": 1043,
        "Within-group agreement": 0.7447916666666666,
        "Cross-group agreement": 0.34895833333333337,
        "Agreement gap": 0.39583333333333326
      },
      {
        "seed": 1044,
        "Within-group agreement": 0.6380208333333334,
        "Cross-group agreement": 0.08854166666666666,
        "Agreement gap": 0.5494791666666667
      },
      {
        "seed": 1045,
        "Within-group agreement": 0.5338541666666666,
        "Cross-group agreement": 0.36067708333333337,
        "Agreement gap": 0.17317708333333326
      },
      {
        "seed": 1046,
        "Within-group agreement": 0.5911458333333334,
        "Cross-group agreement": 0.1640625,
        "Agreement gap": 0.42708333333333337
      },
      {
        "seed": 1047,
        "Within-group agreement": 0.5494791666666666,
        "Cross-group agreement": 0.203125,
        "Agreement gap": 0.34635416666666663
      },
      {
        "seed": 1048,
        "Within-group agreement": 0.5729166666666666,
        "Cross-group agreement": 0.16536458333333334,
        "Agreement gap": 0.40755208333333326
      },
      {
        "seed": 1049,
        "Within-group agreement": 0.78125,
        "Cross-group agreement": 0.19661458333333334,
        "Agreement gap": 0.5846354166666666
      },
      {
        "seed": 1050,
        "Within-group agreement": 0.5651041666666666,
        "Cross-group agreement": 0.1875,
        "Agreement gap": 0.37760416666666663
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Within-group agreement": {
        "mean": 0.4510937499999999,
        "min": 0.3125,
        "max": 0.6588541666666666
      },
      "Cross-group agreement": {
        "mean": 0.2537239583333333,
        "min": 0.11458333333333333,
        "max": 0.40625
      },
      "Agreement gap": {
        "mean": 0.19736979166666666,
        "min": 0.048177083333333315,
        "max": 0.4505208333333333
      }
    },
    "rounds_500": {
      "Within-group agreement": {
        "mean": 0.6660937499999998,
        "min": 0.4791666666666667,
        "max": 0.8828125
      },
      "Cross-group agreement": {
        "mean": 0.27153645833333345,
        "min": 0.06770833333333333,
        "max": 0.8802083333333333
      },
      "Agreement gap": {
        "mean": 0.39455729166666664,
        "min": 0.0026041666666667407,
        "max": 0.6979166666666666
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
