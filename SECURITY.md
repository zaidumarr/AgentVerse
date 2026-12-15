# Security policy

## Supported version

The latest main branch is supported on a best-effort basis. The projects are experimental and provided without warranty.

## Reporting vulnerabilities

Use the repository's Security tab → Report a vulnerability if private vulnerability reporting is enabled. Otherwise contact the maintainer privately using the contact options on their GitHub profile. Do not publish exploit details, secrets, or personal data in public issues. Include a minimal reproduction, affected version, impact, and suggested mitigation. Allow time for investigation before public disclosure.

## Security boundaries

The application is browser-local and does not require credentials, backend services, or API keys. Keep it that way unless a reviewed design explicitly changes the boundary. Do not add analytics, remote code loading, external requests, unreviewed dependencies, or credential collection. Treat contributions as untrusted. Fork PR tests use read-only permissions and must not receive repository secrets.
