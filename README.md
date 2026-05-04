# dual-emergence

A staged dual-agent emergent world generator. Two agents with structurally opposed
priors negotiate at each evolutionary stage. Stages are isolated — only a locked
JSON artifact passes forward. No agent memory bleeds across stages.

## Stages

1. **Formation** — Verge (gradual accretion) vs Cinder (catastrophic events)
2. **Chemistry** — Lithos (mineral redox) vs Solvent (fluid-mediated)
3. **Replicators** — Strand (template-based) vs Cell (compartment-based)
4. **Complex life** — Niche (specialization) vs Crash (extinction-driven radiation)
5. **Cognition** — Tongue (language-first) vs Tool (artifact-first)

Each stage may negotiate a *plateau*: world halts, no further emergence.

## How it runs

```
node bin/run.js --seed 42
```

- `seed.js` produces initial conditions (stellar mass, orbital distance, age, RNG seed)
- For each stage, two persona prompts are loaded from `agents/<stage>/`
- A referee (`referee.js`) runs ≤4 rounds of negotiation; each round both agents
  see the prior round's transcript and respond
- The referee detects concession (or N rounds elapse) and locks a JSON output
  matching `schemas/<stage>.json`
- Stage produces ComfyUI prompts and renders into `renders/<world-id>/`
- Field guide HTML written to `fieldguide/<world-id>.html`

## Requirements

- Node 20+
- `claude` CLI on PATH (no API key needed; uses `--print`)
- ComfyUI running locally at `127.0.0.1:8188` with an SDXL checkpoint available
  (default: `JuggernautXL_Ragnarok.safetensors`)

## Status

MVP — Stage 1 (Formation) only.
