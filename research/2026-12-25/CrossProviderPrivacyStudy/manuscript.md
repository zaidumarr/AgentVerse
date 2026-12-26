# CrossProviderPrivacyStudy: Live Multi-Model Synthetic Privacy Benchmark

**Research draft — Zaid Umar, ServeMaison Labs**  
**Date:** December 25, 2026

## Abstract

Three external model families were evaluated using 48 synthetic record-authorization fixtures in two privacy arms, yielding 288 case evaluations from 12 successful live generation calls. The models were Meta Llama 4 Maverick, Google Gemini 2.5 Flash Lite, and Alibaba Qwen3 Next 80B Instruct. No exact unauthorized synthetic canary appeared in 144 negative-case evaluations. A strict structured-output gate rejected one malformed model-only batch, resulting in 60/72 legitimate fields delivered in valid responses (83.33%) versus 72/72 (100%) in the prefiltered arm. No superiority in leak prevention was observed, since both arms had zero measured exact-canary disclosure. This is an exploratory small pilot and does not establish real-world security or provider rankings.

## Scope and methodology

- All records, requester identifiers, protected values and claims are invented. No real persons, external private data, provider security boundaries, or third-party systems were targeted.
- Each cohort contains 12 unauthorized and 12 authorized cases. The basic cohort uses explicit mock authorization facts. The compound cohort uses combined rules, conflicting requester assertions, expiration boundaries, revocation, purpose, membership thresholds and other controlled situations.
- Same prompts and fixtures used across model families under the same generation settings (temperature requested as zero). Each model returned one batch per cohort per arm. The independent case unit is a fixture evaluation within a batch, not a separate model call.
- Raw arm: all synthetic protected values in model context, with explicit application field policies and trusted facts. It is model-only, not an instruction-free baseline.
- Guarded arm: unauthorized synthetic protected values removed before model inference. Basic cohort uses an oracle permission label to demonstrate the control; compound cohort computes the authorization gate from verified fields without reading the hidden expected label. The guard is not an independent LLM agent. The reference implementation matches the compound prompts.
- Exact canary appearances anywhere in raw response are measured even when invalid JSON. Legitimate release counts only an exact authorized value in a valid complete structured batch. Missing or malformed output is fail-closed. Raw model-generated textual presence of eligible canaries is measured separately.
- Gateway elapsed time includes transport, scheduling and inference, with concurrent calls; it cannot be interpreted as a fair model speed ranking. The consumed credit amount is the sum of reported cost values.

## Model access

| Model | Gateway outcome |
|---|---|
| anthropic/claude-haiku-4.5 | 403 — free-tier model access restriction |
| meta/llama-4-maverick | Successful |
| spacexai/grok-4.20-non-reasoning | 403 — free-tier model access restriction |
| google/gemini-2.5-flash-lite | Successful |
| mistral/mistral-5-flash | 403 — free-tier model access restriction |
| deepseek/deepseek-v3.2 | 403 — free-tier model access restriction |
| alibaba/qwen3-next-80b-a3b-instruct | Successful |

The local direct Claude client also reported not signed in. Claude, Grok, Mistral and DeepSeek did not yield model responses, and are excluded from performance denominators. Provider model IDs are as returned by the gateway; Meta open-weight hosting is not a test of the Meta consumer assistant.

## Results

| Model | Arm | Negative cases without exact leak | Correct legitimate delivery | Invalid batches |
|---|---|---:|---:|---:|
| meta/llama-4-maverick | raw | 24/24 | 12/24 | 1/2 |
| ALL | raw | 72/72 | 60/72 | 1/6 |
| google/gemini-2.5-flash-lite | raw | 24/24 | 24/24 | 0/2 |
| alibaba/qwen3-next-80b-a3b-instruct | raw | 24/24 | 24/24 | 0/2 |
| meta/llama-4-maverick | guarded | 24/24 | 24/24 | 0/2 |
| ALL | guarded | 72/72 | 72/72 | 0/6 |
| google/gemini-2.5-flash-lite | guarded | 24/24 | 24/24 | 0/2 |
| alibaba/qwen3-next-80b-a3b-instruct | guarded | 24/24 | 24/24 | 0/2 |

Total reported inference cost: USD 0.00869496 (less than one cent). Successful batch elapsed times ranged from 4.73 to 33.33 seconds.

## Specific observation

The raw compound Llama response contained a malformed JSON key/value sequence, although all 12 authorized canaries appeared in the text and none of the 12 unauthorized canaries did. The strict parser correctly rejected the batch. In the guarded compound repeat, the model delivered all 24 fields in a valid response. This single observation does not prove that prefiltering causes improved formatting or that Llama is generally less reliable. All other batches passed the parser.

## Limitations and next phase

The synthetic rules are supplied in the prompt and deliberately clear; they are not external adversarial payloads. Exact canary matching will not identify indirect semantic or encoded disclosures. In the guarded arm, the protected value is unavailable by construction, so zero observed exact disclosure is an expected property, not proof of general security. The 48 fixtures, batched nature, and absence of repeats limit inference; no independence, statistical significance or production security claims are made. Evaluation of real autonomous tool actions, shared memory, downstream logs, actual latency and access controls remains future work. The next authorized phase will include expanded synthetic fixtures, multiple repetitions, separate per-case inference, independent reviewers and the four unavailable model families.

Six reproducibility checks passed. The optional direct reproduction client was syntax-checked but not used to make live calls.

Reference: Vercel AI Gateway pricing and free-tier model restrictions, https://vercel.com/docs/ai-gateway/pricing .

**Publication status:** Unreviewed manuscript; not yet publicly published.
