# AgentLanguage — ServeMaison Labs
Research prototype for learned symbolic communication and separate standardized cryptographic protection.

Run `node experiment.mjs` for the pilot and `node experiment.mjs --holdout` for the new-seed follow-up. No dependencies are required on Node.js 26.8.1.

Fifteen independently identified policy participants learn arbitrary token mappings for two attributes of a synthetic referential task. Conditions: isolated groups, independent collaborative agents, one shared matrix and periodically synchronized local matrices. The final condition aggregates local parameter deltas every 100 interactions; this is not a live fleet of language models. Token slots and attribute factorization are built into the experiment.

A known-label observer learns from 500 synthetic examples. This deliberately evaluates whether fluent communication provides secrecy; it does not test real messaging or external systems. Standard Node crypto provides ML-KEM-768 key establishment, HKDF-SHA-256 derivation and AES-256-GCM authenticated encryption. A new key is established per mock envelope; nonce, authentication tag and contextual AAD are used. Roundtrip and tampering tests are interoperability checks, not quantum cryptanalysis or proof of unbreakability. No credentials or personal data are included.

NIST FIPS 203: https://www.nist.gov/publications/module-lattice-based-key-encapsulation-mechanism-standard
