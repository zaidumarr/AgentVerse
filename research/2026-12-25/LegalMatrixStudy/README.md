# LegalMatrix — ServeMaison Labs

A reproducible document-processing throughput study with serial, independent parallel, shared-row-matrix and column-specialist architectures. Each produces the same 15 numerical extraction fields and an identical SHA-256 output digest.

## Reproduce
Node.js 26.8.1, no dependencies:
```sh
node benchmark.mjs corpus
python3 -m unittest test_prepare.py
```

The included corpus is a pinned public U.S. Code mirror sample: 2,873 distinct source URLs, 2,857 exact text hashes, and 25 titles. Text fields are excerpts as supplied by the mirror; completeness and currency against the official source have not been verified. The 15,000-job stress run repeats these real records deterministically; it is **not 15,000 distinct legal documents**.

## Full distinct-document follow-up
Download official Federal Register XML ZIP archive(s) from https://www.govinfo.gov/bulkdata/FR/2025 or https://www.govinfo.gov/bulkdata/FR . Use the XML variant, then run:
```sh
python3 prepare_govinfo.py /path/to/FR-2025.zip --count 15000 --out official-corpus
node benchmark.mjs official-corpus
```
The parser rejects insufficient distinct document numbers instead of silently repeating records. It has three fixture tests, but the real archive ingestion has not been verified because bulk external downloads were unavailable. Use historical documents for research, not current legal advice.

## Evidence and limitations
The benchmark scans deterministic lexical features, not legal reasoning, document summarization, or model inference. The workstation has eight logical CPUs; 15 worker threads share the same processor. Timings are for warmed workers and include compute, aggregation and audit, excluding corpus acquisition, parsing, input buffer preparation and worker startup. Worker startup is measured separately. No production deployment or external repository was created.
