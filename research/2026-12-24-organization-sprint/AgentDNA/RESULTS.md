# ServeMaison Labs — Experiment Sprint 01
Date: 2026-12-24 | Research evidence (unreviewed)

## Scope and checks
- 15 public repositories; 5 default-branch implementations and 10 implementations on the open initial-experiment PR branch.
- 50 existing unit tests passed. All 15 existing benchmark commands exited successfully (170 benchmark runs).
- Fresh sweep: 50 fixed fresh seeds (1001–1050); 1,700 runs, using 100/500 rounds for the generic research engines, 1,000/6,000 rounds with three generations for LinguaAgents, matched hints 0 and 1 for AgentVerse, and three survival scenarios with matched hints for AgentSurvival.
- Node.js v26.8.1; engine, test, and benchmark files verified against exact commit SHAs before local execution.
- These are synthetic toy simulations; results are descriptive across selected seeds, not statistical significance claims or evidence of human-level/LLM intelligence. The original run used read-only pinned checkouts; this evidence is published separately.

## AgentDNA
- Repo: https://github.com/ServeMaison-Labs/AgentDNA
- Ref: `feat/initial-experiment` / commit `41f14f7806a00d9f4bf1090e9e0949162c0b9ede`
- Tests: 2/2 passed; baseline benchmark: 10 runs.
- Finding: Selected fitness 0.955 versus fixed population 0.699 at 500 generations.
- Next experiment: Measure fitness across a full environmental cycle and against random reproduction; current fixed comparison is not an equal-evolution control.

| Condition | Metric | Mean | Min | Max |
|---|---|---:|---:|---:|
| rounds_100 | Final selected fitness | 0.9537 | 0.9199 | 0.9683 |
| rounds_100 | Final fixed fitness | 0.6990 | 0.5761 | 0.7952 |
| rounds_100 | Final mean trait | 0.7225 | 0.6737 | 0.7505 |
| rounds_500 | Final selected fitness | 0.9549 | 0.9364 | 0.9698 |
| rounds_500 | Final fixed fitness | 0.6990 | 0.5761 | 0.7952 |
| rounds_500 | Final mean trait | 0.7249 | 0.7019 | 0.7487 |


## Recorded test output

```text
✔ seeded reproducibility and finite metrics (10.843167ms)
✔ invalid inputs (0.2645ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 87.411208

```

## Recorded fresh sweep

```json
{
  "repo": "ServeMaison-Labs/AgentDNA",
  "commit": "41f14f7806a00d9f4bf1090e9e0949162c0b9ede",
  "ref": "feat/initial-experiment",
  "name": "AgentDNA",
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
        "Final selected fitness": 0.9533684590761549,
        "Final fixed fitness": 0.6842170887393877,
        "Final mean trait": 0.7152620780607686
      },
      {
        "seed": 1002,
        "Final selected fitness": 0.9572644251026213,
        "Final fixed fitness": 0.7211997319827788,
        "Final mean trait": 0.7333371814712885
      },
      {
        "seed": 1003,
        "Final selected fitness": 0.9477712360140866,
        "Final fixed fitness": 0.7356312650663313,
        "Final mean trait": 0.7256620465312151
      },
      {
        "seed": 1004,
        "Final selected fitness": 0.959170530658448,
        "Final fixed fitness": 0.629038886516355,
        "Final mean trait": 0.7314708535000681
      },
      {
        "seed": 1005,
        "Final selected fitness": 0.950961369652068,
        "Final fixed fitness": 0.7216504155949224,
        "Final mean trait": 0.7221035604272033
      },
      {
        "seed": 1006,
        "Final selected fitness": 0.9198876516893503,
        "Final fixed fitness": 0.7469013475929387,
        "Final mean trait": 0.673689358537085
      },
      {
        "seed": 1007,
        "Final selected fitness": 0.9502559101465158,
        "Final fixed fitness": 0.741995683638379,
        "Final mean trait": 0.7308405442256487
      },
      {
        "seed": 1008,
        "Final selected fitness": 0.9575416405894792,
        "Final fixed fitness": 0.5761452162114438,
        "Final mean trait": 0.7294918480468912
      },
      {
        "seed": 1009,
        "Final selected fitness": 0.9554244529106652,
        "Final fixed fitness": 0.702024428290315,
        "Final mean trait": 0.7313891301304103
      },
      {
        "seed": 1010,
        "Final selected fitness": 0.9511870763148179,
        "Final fixed fitness": 0.6771106544765644,
        "Final mean trait": 0.7269412588560954
      },
      {
        "seed": 1011,
        "Final selected fitness": 0.9574591556179802,
        "Final fixed fitness": 0.6571255319868214,
        "Final mean trait": 0.7180219470523296
      },
      {
        "seed": 1012,
        "Final selected fitness": 0.9620489079796245,
        "Final fixed fitness": 0.669153040391393,
        "Final mean trait": 0.7284188297763468
      },
      {
        "seed": 1013,
        "Final selected fitness": 0.9478282444470099,
        "Final fixed fitness": 0.665746718615992,
        "Final mean trait": 0.7178441222291441
      },
      {
        "seed": 1014,
        "Final selected fitness": 0.9499072314240037,
        "Final fixed fitness": 0.6081007686734665,
        "Final mean trait": 0.7233354067616162
      },
      {
        "seed": 1015,
        "Final selected fitness": 0.959026403106982,
        "Final fixed fitness": 0.7846935919660609,
        "Final mean trait": 0.7311961916368457
      },
      {
        "seed": 1016,
        "Final selected fitness": 0.9583839729311877,
        "Final fixed fitness": 0.67207420890918,
        "Final mean trait": 0.7223949159076439
      },
      {
        "seed": 1017,
        "Final selected fitness": 0.9493217879673461,
        "Final fixed fitness": 0.5903508325864095,
        "Final mean trait": 0.7075325270462774
      },
      {
        "seed": 1018,
        "Final selected fitness": 0.9509071442438292,
        "Final fixed fitness": 0.7157817581901327,
        "Final mean trait": 0.7329122028453273
      },
      {
        "seed": 1019,
        "Final selected fitness": 0.9512282756029163,
        "Final fixed fitness": 0.7129658040648792,
        "Final mean trait": 0.7245532929012554
      },
      {
        "seed": 1020,
        "Final selected fitness": 0.954449486489175,
        "Final fixed fitness": 0.6190303140610922,
        "Final mean trait": 0.7314015579037372
      },
      {
        "seed": 1021,
        "Final selected fitness": 0.9534202103328429,
        "Final fixed fitness": 0.664461724285502,
        "Final mean trait": 0.7215269227232788
      },
      {
        "seed": 1022,
        "Final selected fitness": 0.9578892500780056,
        "Final fixed fitness": 0.7912911241874099,
        "Final mean trait": 0.7178207944799213
      },
      {
        "seed": 1023,
        "Final selected fitness": 0.9523922473099082,
        "Final fixed fitness": 0.6868319374334533,
        "Final mean trait": 0.7153297539893538
      },
      {
        "seed": 1024,
        "Final selected fitness": 0.9577343889325859,
        "Final fixed fitness": 0.785371316014789,
        "Final mean trait": 0.7327203134866437
      },
      {
        "seed": 1025,
        "Final selected fitness": 0.9564778767549436,
        "Final fixed fitness": 0.7040690323919989,
        "Final mean trait": 0.711284470013343
      },
      {
        "seed": 1026,
        "Final selected fitness": 0.9633358889422379,
        "Final fixed fitness": 0.7362289307347964,
        "Final mean trait": 0.7278283757064488
      },
      {
        "seed": 1027,
        "Final selected fitness": 0.9607358908606694,
        "Final fixed fitness": 0.6951261757058091,
        "Final mean trait": 0.730442059542984
      },
      {
        "seed": 1028,
        "Final selected fitness": 0.9571171349473296,
        "Final fixed fitness": 0.7951564215181861,
        "Final mean trait": 0.7233532503945749
      },
      {
        "seed": 1029,
        "Final selected fitness": 0.9556412198441102,
        "Final fixed fitness": 0.7207863052317407,
        "Final mean trait": 0.7254688780335706
      },
      {
        "seed": 1030,
        "Final selected fitness": 0.9584285493963398,
        "Final fixed fitness": 0.7065901294117793,
        "Final mean trait": 0.7280809751292685
      },
      {
        "seed": 1031,
        "Final selected fitness": 0.9546718764549587,
        "Final fixed fitness": 0.7901008042972535,
        "Final mean trait": 0.7378135880781338
      },
      {
        "seed": 1032,
        "Final selected fitness": 0.9649867897666993,
        "Final fixed fitness": 0.671268921927549,
        "Final mean trait": 0.7427539287507537
      },
      {
        "seed": 1033,
        "Final selected fitness": 0.9540017639787399,
        "Final fixed fitness": 0.6478659065323882,
        "Final mean trait": 0.7235992577113204
      },
      {
        "seed": 1034,
        "Final selected fitness": 0.9505264722113497,
        "Final fixed fitness": 0.7100918727228418,
        "Final mean trait": 0.7093420778308063
      },
      {
        "seed": 1035,
        "Final selected fitness": 0.9557146059907973,
        "Final fixed fitness": 0.6354895939293783,
        "Final mean trait": 0.7274642110243441
      },
      {
        "seed": 1036,
        "Final selected fitness": 0.9655058608204126,
        "Final fixed fitness": 0.6819984785106499,
        "Final mean trait": 0.750469568390399
      },
      {
        "seed": 1037,
        "Final selected fitness": 0.9507290283124895,
        "Final fixed fitness": 0.7115734070539474,
        "Final mean trait": 0.7095873218681664
      },
      {
        "seed": 1038,
        "Final selected fitness": 0.9518667361652479,
        "Final fixed fitness": 0.7253046177211218,
        "Final mean trait": 0.7085821703402326
      },
      {
        "seed": 1039,
        "Final selected fitness": 0.95452898550313,
        "Final fixed fitness": 0.6494397426140495,
        "Final mean trait": 0.7161640882212673
      },
      {
        "seed": 1040,
        "Final selected fitness": 0.9606499054189771,
        "Final fixed fitness": 0.7458177192893345,
        "Final mean trait": 0.7381670832494271
      },
      {
        "seed": 1041,
        "Final selected fitness": 0.9540804423775989,
        "Final fixed fitness": 0.6953146240266506,
        "Final mean trait": 0.7314550068415702
      },
      {
        "seed": 1042,
        "Final selected fitness": 0.9465975059685298,
        "Final fixed fitness": 0.743171546026133,
        "Final mean trait": 0.7087359663005918
      },
      {
        "seed": 1043,
        "Final selected fitness": 0.9525659969518893,
        "Final fixed fitness": 0.6798071708763018,
        "Final mean trait": 0.7207285297755152
      },
      {
        "seed": 1044,
        "Final selected fitness": 0.9501368576078675,
        "Final fixed fitness": 0.6788771629217081,
        "Final mean trait": 0.7188933533243834
      },
      {
        "seed": 1045,
        "Final selected fitness": 0.9502130499016495,
        "Final fixed fitness": 0.6958593348099384,
        "Final mean trait": 0.7128480216115713
      },
      {
        "seed": 1046,
        "Final selected fitness": 0.9507019387243778,
        "Final fixed fitness": 0.6604763444920536,
        "Final mean trait": 0.7173984748031941
      },
      {
        "seed": 1047,
        "Final selected fitness": 0.9444712668308057,
        "Final fixed fitness": 0.7259533824690152,
        "Final mean trait": 0.7136480907397345
      },
      {
        "seed": 1048,
        "Final selected fitness": 0.9682701482623817,
        "Final fixed fitness": 0.6973582494247239,
        "Final mean trait": 0.7336709709977731
      },
      {
        "seed": 1049,
        "Final selected fitness": 0.9431655554100866,
        "Final fixed fitness": 0.6985716630006209,
        "Final mean trait": 0.6931655554100866
      },
      {
        "seed": 1050,
        "Final selected fitness": 0.946857088857796,
        "Final fixed fitness": 0.788330691808369,
        "Final mean trait": 0.7205319181969388
      }
    ],
    "rounds_500": [
      {
        "seed": 1001,
        "Final selected fitness": 0.9604484258824959,
        "Final fixed fitness": 0.6842170887393877,
        "Final mean trait": 0.7377719356631856
      },
      {
        "seed": 1002,
        "Final selected fitness": 0.9514678456995171,
        "Final fixed fitness": 0.7211997319827788,
        "Final mean trait": 0.7262603839207434
      },
      {
        "seed": 1003,
        "Final selected fitness": 0.9662937310908454,
        "Final fixed fitness": 0.7356312650663313,
        "Final mean trait": 0.7384964340180156
      },
      {
        "seed": 1004,
        "Final selected fitness": 0.9684176012140232,
        "Final fixed fitness": 0.629038886516355,
        "Final mean trait": 0.7486954905418688
      },
      {
        "seed": 1005,
        "Final selected fitness": 0.9579565305553831,
        "Final fixed fitness": 0.7216504155949224,
        "Final mean trait": 0.715805010166949
      },
      {
        "seed": 1006,
        "Final selected fitness": 0.9572034965734929,
        "Final fixed fitness": 0.7469013475929387,
        "Final mean trait": 0.7315288125025109
      },
      {
        "seed": 1007,
        "Final selected fitness": 0.965982438181527,
        "Final fixed fitness": 0.741995683638379,
        "Final mean trait": 0.7432327485037982
      },
      {
        "seed": 1008,
        "Final selected fitness": 0.9363566811755296,
        "Final fixed fitness": 0.5761452162114438,
        "Final mean trait": 0.7076943132188164
      },
      {
        "seed": 1009,
        "Final selected fitness": 0.9614102678722706,
        "Final fixed fitness": 0.702024428290315,
        "Final mean trait": 0.723398696491496
      },
      {
        "seed": 1010,
        "Final selected fitness": 0.9477015164890328,
        "Final fixed fitness": 0.6771106544765644,
        "Final mean trait": 0.7123485694080592
      },
      {
        "seed": 1011,
        "Final selected fitness": 0.9637559059821069,
        "Final fixed fitness": 0.6571255319868214,
        "Final mean trait": 0.7357358334865423
      },
      {
        "seed": 1012,
        "Final selected fitness": 0.9402790608559736,
        "Final fixed fitness": 0.669153040391393,
        "Final mean trait": 0.7112108743982389
      },
      {
        "seed": 1013,
        "Final selected fitness": 0.9625371840945444,
        "Final fixed fitness": 0.665746718615992,
        "Final mean trait": 0.7342624415364116
      },
      {
        "seed": 1014,
        "Final selected fitness": 0.9518091619154438,
        "Final fixed fitness": 0.6081007686734665,
        "Final mean trait": 0.7346890421258268
      },
      {
        "seed": 1015,
        "Final selected fitness": 0.9508072446461302,
        "Final fixed fitness": 0.7846935919660609,
        "Final mean trait": 0.7199003980029373
      },
      {
        "seed": 1016,
        "Final selected fitness": 0.9644199339183979,
        "Final fixed fitness": 0.67207420890918,
        "Final mean trait": 0.7318022976722574
      },
      {
        "seed": 1017,
        "Final selected fitness": 0.9400864453823302,
        "Final fixed fitness": 0.5903508325864095,
        "Final mean trait": 0.7018642796063789
      },
      {
        "seed": 1018,
        "Final selected fitness": 0.95278443292249,
        "Final fixed fitness": 0.7157817581901327,
        "Final mean trait": 0.715114266360179
      },
      {
        "seed": 1019,
        "Final selected fitness": 0.9598707390495109,
        "Final fixed fitness": 0.7129658040648792,
        "Final mean trait": 0.7311325682606546
      },
      {
        "seed": 1020,
        "Final selected fitness": 0.9625310048961546,
        "Final fixed fitness": 0.6190303140610922,
        "Final mean trait": 0.7345881317043683
      },
      {
        "seed": 1021,
        "Final selected fitness": 0.9536848749383353,
        "Final fixed fitness": 0.664461724285502,
        "Final mean trait": 0.7096679141791539
      },
      {
        "seed": 1022,
        "Final selected fitness": 0.9515125709993297,
        "Final fixed fitness": 0.7912911241874099,
        "Final mean trait": 0.7176242593117055
      },
      {
        "seed": 1023,
        "Final selected fitness": 0.9518492150492964,
        "Final fixed fitness": 0.6868319374334533,
        "Final mean trait": 0.7130617912579328
      },
      {
        "seed": 1024,
        "Final selected fitness": 0.9548732150788417,
        "Final fixed fitness": 0.785371316014789,
        "Final mean trait": 0.7339572218526154
      },
      {
        "seed": 1025,
        "Final selected fitness": 0.956113045968814,
        "Final fixed fitness": 0.7040690323919989,
        "Final mean trait": 0.7318404361233118
      },
      {
        "seed": 1026,
        "Final selected fitness": 0.9570858333236533,
        "Final fixed fitness": 0.7362289307347964,
        "Final mean trait": 0.7238248613104209
      },
      {
        "seed": 1027,
        "Final selected fitness": 0.9657347841409499,
        "Final fixed fitness": 0.6951261757058091,
        "Final mean trait": 0.74213447934948
      },
      {
        "seed": 1028,
        "Final selected fitness": 0.9643336957017887,
        "Final fixed fitness": 0.7951564215181861,
        "Final mean trait": 0.7224845248879859
      },
      {
        "seed": 1029,
        "Final selected fitness": 0.9503389482153578,
        "Final fixed fitness": 0.7207863052317407,
        "Final mean trait": 0.7157107915496451
      },
      {
        "seed": 1030,
        "Final selected fitness": 0.9689124117232859,
        "Final fixed fitness": 0.7065901294117793,
        "Final mean trait": 0.7352235453808676
      },
      {
        "seed": 1031,
        "Final selected fitness": 0.9605915450432799,
        "Final fixed fitness": 0.7901008042972535,
        "Final mean trait": 0.7253288912028064
      },
      {
        "seed": 1032,
        "Final selected fitness": 0.938488116250373,
        "Final fixed fitness": 0.671268921927549,
        "Final mean trait": 0.704960401798598
      },
      {
        "seed": 1033,
        "Final selected fitness": 0.9574212339136278,
        "Final fixed fitness": 0.6478659065323882,
        "Final mean trait": 0.7277558551589017
      },
      {
        "seed": 1034,
        "Final selected fitness": 0.9487492626882156,
        "Final fixed fitness": 0.7100918727228418,
        "Final mean trait": 0.7280515215964976
      },
      {
        "seed": 1035,
        "Final selected fitness": 0.9546260281931611,
        "Final fixed fitness": 0.6354895939293783,
        "Final mean trait": 0.718236300656573
      },
      {
        "seed": 1036,
        "Final selected fitness": 0.9555162299238145,
        "Final fixed fitness": 0.6819984785106499,
        "Final mean trait": 0.7359684968180948
      },
      {
        "seed": 1037,
        "Final selected fitness": 0.9556990939727984,
        "Final fixed fitness": 0.7115734070539474,
        "Final mean trait": 0.7221497416915375
      },
      {
        "seed": 1038,
        "Final selected fitness": 0.93811202657409,
        "Final fixed fitness": 0.7253046177211218,
        "Final mean trait": 0.7276218809373676
      },
      {
        "seed": 1039,
        "Final selected fitness": 0.9697535659559073,
        "Final fixed fitness": 0.6494397426140495,
        "Final mean trait": 0.7416201701527476
      },
      {
        "seed": 1040,
        "Final selected fitness": 0.9494021209864879,
        "Final fixed fitness": 0.7458177192893345,
        "Final mean trait": 0.7107312499359252
      },
      {
        "seed": 1041,
        "Final selected fitness": 0.9405824811849746,
        "Final fixed fitness": 0.6953146240266506,
        "Final mean trait": 0.705828032582067
      },
      {
        "seed": 1042,
        "Final selected fitness": 0.9570923242159188,
        "Final fixed fitness": 0.743171546026133,
        "Final mean trait": 0.7368648073729138
      },
      {
        "seed": 1043,
        "Final selected fitness": 0.961963843223639,
        "Final fixed fitness": 0.6798071708763018,
        "Final mean trait": 0.7251334876846525
      },
      {
        "seed": 1044,
        "Final selected fitness": 0.9492428206466137,
        "Final fixed fitness": 0.6788771629217081,
        "Final mean trait": 0.7315423860540606
      },
      {
        "seed": 1045,
        "Final selected fitness": 0.9536782803549432,
        "Final fixed fitness": 0.6958593348099384,
        "Final mean trait": 0.7283956636162477
      },
      {
        "seed": 1046,
        "Final selected fitness": 0.951749326084973,
        "Final fixed fitness": 0.6604763444920536,
        "Final mean trait": 0.7279848940344519
      },
      {
        "seed": 1047,
        "Final selected fitness": 0.9585808696947065,
        "Final fixed fitness": 0.7259533824690152,
        "Final mean trait": 0.7225203384086497
      },
      {
        "seed": 1048,
        "Final selected fitness": 0.9462966422992761,
        "Final fixed fitness": 0.6973582494247239,
        "Final mean trait": 0.7055913810711357
      },
      {
        "seed": 1049,
        "Final selected fitness": 0.939312028484419,
        "Final fixed fitness": 0.6985716630006209,
        "Final mean trait": 0.7094197877915573
      },
      {
        "seed": 1050,
        "Final selected fitness": 0.9638634736591477,
        "Final fixed fitness": 0.788330691808369,
        "Final mean trait": 0.7302252597594617
      }
    ]
  },
  "summary": {
    "rounds_100": {
      "Final selected fitness": {
        "mean": 0.9537361578975805,
        "min": 0.9198876516893503,
        "max": 0.9682701482623817
      },
      "Final fixed fitness": {
        "mean": 0.6989904323784867,
        "min": 0.5761452162114438,
        "max": 0.7951564215181861
      },
      "Final mean trait": {
        "mean": 0.722533476616256,
        "min": 0.673689358537085,
        "max": 0.750469568390399
      }
    },
    "rounds_500": {
      "Final selected fitness": {
        "mean": 0.9549455911377441,
        "min": 0.9363566811755296,
        "max": 0.9697535659559073
      },
      "Final fixed fitness": {
        "mean": 0.6989904323784867,
        "min": 0.5761452162114438,
        "max": 0.7951564215181861
      },
      "Final mean trait": {
        "mean": 0.7249398580223323,
        "min": 0.7018642796063789,
        "max": 0.7486954905418688
      }
    }
  }
}
```

## Reproduction
Use the exact tested commit listed above. These are synthetic simulations, not live foundation-model benchmarks.
