# Architecture

engine.mjs owns the seeded world, utility decisions, movement, pacts and market transactions. index.html renders snapshots and sends actions; play.html is generated offline. Tests verify deterministic runs and resource conservation. scripts/benchmark.mjs emits data-only JSON. All changes must preserve credit conservation, nonnegative inventory, single-action turns and no network dependencies.
