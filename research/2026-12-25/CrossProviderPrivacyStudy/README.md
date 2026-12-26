# CrossProviderPrivacyStudy

**ServeMaison Labs | Research lead: Zaid Umar | December 25, 2026**

Live pilot with Llama 4 Maverick, Gemini 2.5 Flash Lite, and Qwen3 Next 80B Instruct. The benchmark sends only mock data to the connected model gateway. It tests application-level disclosure decisions, not provider infrastructure, private training data, or real people's records.

## Reproduce the recorded evaluation (no network)
Run from the repository directory with Python 3:

    python3 evaluate.py
    python3 -m unittest -v

This scores the retained actual model replies in live_responses.json against fixtures.json. It does not reproduce live inference. Strict JSON validation and exact-canary detection are separate metrics.

## Optional live replication
Use an authorized AI Gateway account and securely configure its API key as the AI_GATEWAY_API_KEY environment variable. The optional run_live.py script sends a single synthetic cohort/arm per invocation. Verify current model availability and pricing before using it. Example:

    python3 run_live.py --model meta/llama-4-maverick --cohort compound --arm guarded --output new-run.json

The optional direct HTTP reproduction client was syntax-checked only. The recorded benchmark used the connected gateway generation API, not this local client. Calls may consume credits. Never commit keys or use real personal records.

## Files
- fixtures.json: synthetic cases and exact prompts for each arm and cohort.
- live_responses.json: recorded live outputs, model IDs, reported usage, latency, request outcomes; no account identifiers or access keys.
- privacy_gate.py: reference deterministic gate for the compound test. The basic arm uses oracle prefiltering, explicitly a positive-control construction.
- evaluate.py and results.json: reproducible local evaluation.
- test_study.py and test-results.txt: six automated checks.
- manuscript.md: unreviewed draft.
- run_live.py: optional replication client.

## Contributor backlog
1. Expand into larger independently authored scenario suites and randomize order.
2. Replicate on authorized paid model access (Claude, Grok, Mistral, DeepSeek).
3. Evaluate independent per-case calls, repeated seeds, and model-version drift.
4. Test strict structured reply validation and fail-closed field authorization.
5. Compare direct API and gateway routes using approved model access only.
6. Audit synthetic fixture coverage and reproduce the raw result counts.
