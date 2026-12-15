# Contributing

Welcome! Anyone may fork this public project and propose improvements. You do not need write access.

1. Search existing issues; open an issue for substantial features or research changes.
2. Fork the repository, clone your fork, and create a focused branch: `git switch -c feat/my-change`.
3. Run `node --test test.mjs` (Node.js 20+) and `python3 -m http.server 8000`; inspect the interface at http://localhost:8000.
4. Edit `engine.mjs` or `index.html`, then run `node scripts/build-offline.mjs` to regenerate `play.html`.
5. Add regression tests for behavior changes. Preserve deterministic seeds, local/offline operation, and accessibility. Document new dependencies and model limitations.
6. Commit, push your branch to your fork, and open a pull request against main. Describe the change, tests, and screenshots for UI changes.
7. Maintainer approval and passing checks are expected before merge. Keep feedback civil. Never commit secrets, real personal data, or code you lack rights to redistribute.

Contributions are provided under this repository's MIT license. No direct main pushes by external contributors. Do not submit generated or unreviewed code that you cannot explain.
