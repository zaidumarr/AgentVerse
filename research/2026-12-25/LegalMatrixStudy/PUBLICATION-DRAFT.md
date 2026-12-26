# LegalMatrix: Comparative Throughput of Individual, Collaborative, and Shared-Matrix Legal Text Processing
**Author: Zaid Umar | ServeMaison Labs | December 25, 2026**
**Research manuscript draft — not peer-reviewed or published**

## Abstract
We evaluated four processing architectures against identical 15-column extraction outputs. A public U.S. Code mirror supplied 2,873 distinct source identifiers across 25 titles; 2,857 exact text hashes were distinct. We ran a distinct-section pilot and a 15,000-review-job load test with deterministic repetition. All 120 timed trials matched their respective output matrix hashes. The 15-worker shared matrix had a median warm runtime of 24.12 ms versus 94.41 ms serial on the larger workload. This tests lexical scanning and parallel coordination rather than legal comprehension. A full 15,000-distinct-document experiment remains pending because bulk corpus acquisition was not available.

## Sample and method
The third-party mirror is pinned at commit fbb76033825661e124636ef96af8fb8588386c62 (https://github.com/CourtGPT/us-code). We deduplicated by source URL, excluded text under 50 characters, and retained the longest available text for duplicate identifiers. The sample is availability-based and may be incomplete. There is no claim of authoritative current-law accuracy. Five measured repetitions per architecture, worker count and workload followed a warm-up. Order was rotated. Every mode produces the same lexical feature matrix and an exact SHA-256 checksum; matrix workers conduct column-level collective audit.

## 15,000-job load test, 15 workers
| Architecture | Median elapsed (ms) | Speedup vs serial | Compute (ms) | Audit (ms) | Decoded records |
|---|---:|---:|---:|---:|---:|
| serial | 94.41 | 1.00× | 93.64 | 0.70 | 15,000 |
| independent | 24.76 | 3.81× | 23.89 | 0.68 | 15,000 |
| shared_matrix | 24.12 | 3.91× | 23.29 | 0.72 | 15,000 |
| column_specialists | 46.24 | 2.04× | 44.96 | 0.73 | 225,000 |

## Worker scaling (15,000 review jobs)
| Workers | Serial (ms) | Independent (ms) | Shared matrix (ms) | Column specialists (ms) | Startup (ms) |
|---:|---:|---:|---:|---:|---:|
| 4 | 94.69 | 29.55 | 30.30 | 69.29 | 20.26 |
| 8 | 94.46 | 24.92 | 25.02 | 53.90 | 40.52 |
| 15 | 94.41 | 24.76 | 24.12 | 46.24 | 80.60 |

## Interpretation
Shared matrix and row-parallel independent processing were nearly tied in the 15-worker configuration. The shared matrix was about 3.91× faster than serial after startup, but independent workers reached about 3.81×. At 15 workers, the measured startup (80.60 ms) alone exceeds the warm shared-matrix runtime; a rough single cold-run sum is 104.72 ms versus 94.41 ms serial. Matrix column specialization read the same input 15 times: 225,000 decodes for 15,000 jobs; it was slower than row partitioning.

## Limits and next experiment
The 15,000 jobs reused real text, so they must not be reported as 15,000 distinct full legal documents. Timings exclude acquisition, input setup, and model inference. The sample has 6,897,613 UTF-8 input bytes in the repeated workload. No accuracy assessment of legal conclusions was conducted. For the next phase, use 15,000 individually numbered Federal Register documents from official archives, benchmark both cold and warm workers, and use independently labeled semantic extraction tasks. Official data: https://www.govinfo.gov/bulkdata/FR ; XML guide: https://www.govinfo.gov/bulkdata/FR/resources/FDsys_OFR-XML_User-Guide-v1.pdf .
