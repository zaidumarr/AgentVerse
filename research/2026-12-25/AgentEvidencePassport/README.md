# AgentEvidencePassport

ServeMaison Labs | Research lead: Zaid Umar | December 25, 2026

A live, synthetic cross-model pilot testing source-aware consensus, selective decision renewal, and dissent certificates. The three model families are Meta Llama 4 Maverick, Google Gemini 2.5 Flash Lite, and Alibaba Qwen3 Next 80B Instruct.

The benchmark uses fictional measurements with explicit threshold rules and a synthetic source registry. No private information, outside organizations' systems, or real-world decisions are involved.

## Reproduce the recorded results offline

Requires Python 3 standard library only.

    python3 evaluate.py
    python3 -m unittest -v

This replays actual saved model responses rather than rerunning inference. The live requests were made through an authorized gateway. Exact prompts and model identifiers are saved in fixtures.json. All source identifiers, version changes, authority statuses and revocations are synthetic.

## Files

- fixtures.json — 60 cases, synthetic evidence, exact prompts and model assignments.
- live_responses.json — actual response text, returned model IDs, timing and usage.
- evaluate.py — strict parsing, source grouping, refresh selection, review evaluation, dissent certificates and post-hoc recovery diagnostics.
- recorded_results.json — original evaluated data.
- replayed_results.json — independently replayed result counts.
- test_evaluate.py and test-results.txt — seven automated reproducibility checks.
- manuscript.md — unreviewed manuscript.

## Contributor backlog

- Add independently authored non-numeric cases that cannot be solved by a trivial deterministic threshold function.
- Randomize and counterbalance source assignments and reviewer sample order; repeat across independent model sessions.
- Test stale, delayed, incomplete or independently incorrect registry information.
- Compare against an equal-token full-review baseline and a deterministic solver.
- Design genuine authenticated source records with signed attestations, version control and revocation notifications.
- Replicate on Claude, Grok, Mistral and DeepSeek when authorized access is available.
- Audit improper deferral and valid decision release as well as accuracy.

The protocol is an exploratory design, not a first-in-the-world claim, cryptographic verification system, or production-ready safety mechanism.
