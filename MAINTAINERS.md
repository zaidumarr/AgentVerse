# Maintainer merge checklist

- Use GitHub Settings → Rules → Rulesets to protect main. Require pull requests, one approval (including code owner), dismiss stale approvals, require approval of the latest reviewable push, require resolved conversations, require passing CI / Engine tests, block force pushes and deletion. Keep bypass empty except a deliberately chosen emergency administrator if necessary.
- Prefer squash merge; disable merge commits and rebase merge if a linear history is desired. Delete merged feature branches automatically.
- Settings → Actions: read-only default workflow permissions, do not allow Actions to create/approve pull requests, require approval for external contributors' workflow runs. Never run untrusted PR code with repository secrets.
- Enable private vulnerability reporting and available secret scanning/push protection in Settings → Security. Review external collaborators and keep only trusted maintainers with write access.
- Enable public Pages from main / (root) if desired. Check the published site after changes. Every merge should retain local/offline behavior.
- No direct commits to main after rules are enabled. Review all changes to engines, license, workflows, and deployment. A policy file alone does not enforce these settings; configure them in GitHub and verify with a test pull request.
