# Reality Actor Architecture

This doc summarizes the modular approach we are using so contributors can plug in AO data, HTMX fragments, and future agent systems without reworking the front end.

## Stack overview

- **HTML + CSS**: layout, typography, and audio/canvas scaffolding live in static markup so the page can be hosted anywhere.
- **HTMX**: nav links use `hx-get`/`hx-target` to fetch server-rendered fragments (world descriptions, schema forms, AO data) into `#reality-panel`. We stay out of SPA territory while keeping the UI reactive.
- **Three.js**: `app.js` renders the optical refraction background and exposes a single `setReality` entry point for swapping media.
- **Reality config/controller**: `reality-config.js` defines each world/actor (ids, routes, background metadata, optional AO process IDs), and `reality-controller.js` centralizes `setReality` so nav clicks, sockets, or AI triggers can reuse the same logic.

## Static vs. dynamic actors

- **Static actors**: predefined entries (worlds, tokens, NPCs) listed in the config. They load instantly and are ideal for decorative or scripted scenes.
- **Dynamic actors**: registered at runtime (e.g., AO processes, AI agents). After `setReality` runs, we can subscribe to WebSocket/AO feeds and merge updates into the same presentation layer without changing the background logic.

## AO/Web3 readiness

- Config entries include placeholders for AO process IDs, schema IDs, token gates, or any metadata we need later. Swapping to another chain or agent system means filling new values, not rewriting components.
- HTMX endpoints can proxy AO APIs (Reality.Info, Schema, Chat) and stream HTML fragments directly into the panel.

## Interaction flow

1. User enables audio and lands on the preloader.
2. Clicking `_WORLDS`, `_TOKENS`, `_AGENTS`, or `_DASHBOARD` triggers both `setReality` (for background swap) and an HTMX fragment fetch.
3. The Three.js layer, fallback gradient, and CSS accents align with the selected reality, while the panel renders live content from the server/AO feed.
4. Future features—token gating, AI scene swaps, WebSocket-driven agents—just push new configs or fragments into the same slots.

This structure keeps the codebase approachable (HTML/HTMX/JS) while leaving clear guardrails for AO, token gating, or agentic extensions.
