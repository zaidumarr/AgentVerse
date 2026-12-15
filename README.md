# AgentVerse

Build alliances, trade resources and outscore five autonomous rivals in 60 turns.

An open-source agent simulation by ServeMaison LLC.

## Play locally

**Quick start:** Download [`play.html`](./play.html) using GitHub's Download raw file button, then open it directly in your browser. It is a generated offline bundle of the engine and interface; edit `engine.mjs` and `index.html` for development.

Clone or download the repository. From its directory, run `python3 -m http.server 8000` and open http://localhost:8000. No API key, account or npm install needed. Select Play or Watch AI and change the seed to reproduce worlds.

Move with arrows or WASD; gather on resource tiles, eat food to recover, trade one ore for one food with an adjacent rival or form a pact. Ore earns 2 points; pacts earn 3 points. Every action advances the world one turn. Food is consumed every five turns. Watch mode lets every agent act.

On the hosted page, select **Share this world** to copy a replay link for the current world seed and mode. Anyone who opens it starts the same world at turn zero; played turns are not included. On the downloaded offline page, share the seed and mode manually.

## Agent architecture

Agents use goal scoring, breadth-first pathfinding, visit memory, resource budgets and distinct strategy preferences. They choose actions independently on each turn. This is utility-based agent AI, not neural reinforcement learning or an LLM.

## Tests

Run `node --test test.mjs` with Node.js 18+. The deterministic engine is separated from the browser interface. Tests cover seeded simulations, resource bounds, ending conditions and invalid moves.

## Hosting

This is a static site. In GitHub Settings → Pages, choose Deploy from a branch, main, /(root), Save. After a successful Pages deployment, the repository's Pages settings will display the public URL. No server-side API required.

## Contributing

Ideas: additional agent policies, scenarios, richer memory, telemetry, and accessible interfaces. Licensed under MIT.

## v2: cooperative alliances and agent inspector

Allies can share one food unit with a neighboring ally while keeping at least one. Cooperative AI agents consider sharing when an ally is low on food. The inspector shows current pacts, food sent/received and the chosen utility-ranked action with alternatives. These are heuristic scores, not hidden neural reasoning. Sharing does not create resources or points.

## P2: shared market prototype

A finite global market trades food and ore for credits; prices change with inventory. Agents can buy or sell as one action. Credits are conserved between the market and agents. This is a simple shared economy, not a civilization, negotiation or production simulation yet.

Run `node scripts/benchmark.mjs` to export ten deterministic simulations as JSON. See docs/ARCHITECTURE.md and docs/ROADMAP.md.

## Save and replay

Download a local JSON replay after playing or observing agents. Load it to reconstruct the world from its seed, mode and successful actions. Invalid, oversized or out-of-range replay files are rejected without replacing the current game. Replays are intended for the same engine version; future rule changes may alter outcomes. No network, accounts or personal data. The earlier world-sharing feature (where present) shares only the starting seed, not progress.
