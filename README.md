# TrustWeave

Explainable trust and risk intelligence layer for regulated, trust-critical systems (fintech, Account Aggregator platforms). Backend infrastructure only — no UI, no servers.

## Run

```bash
python main.py                  # Built-in examples
python main.py path/to.json     # Activities from JSON file (CI-friendly)
```

Expects JSON: a **list** of activity objects, or a single object. Each activity must have `user_id`, `action`, `timestamp` (ISO 8601 or epoch). Optional: `resource`, `metadata`, `source`, `ip`, `user_agent`.

## Layout

```
trustweave/
├── main.py                 # Entry point: ingest → evaluate → signal
├── trustweave/
│   ├── ingestion/          # Normalize raw activity dicts
│   ├── engine/             # Rule-based risk evaluation (deterministic)
│   └── output/             # Trust signal output
```

- **Ingestion**: Validates and normalizes raw activity. Required: `user_id`, `action`, `timestamp`. Produces a canonical dict for downstream use.
- **Engine**: Runs deterministic rules (off-hours, high-sensitivity actions, missing resource/source). Each rule yields `(rule_id, severity, explanation)`. No ML.
- **Output**: Builds a trust signal (e.g. `risk_level`, `findings`, `activity_id`) for APIs, audit logs, or AA/fintech pipelines.

## Design

- **Single entry point**: `main.py` runs the full flow. Suitable for CLI, CI, or embedding in larger systems.
- **Modular pipeline**: Ingestion, evaluation, and output are separate. Swap or extend rules without touching ingestion or signals.
- **Explainable**: Every finding includes `rule_id` and `explanation`. No black-box scoring.
- **Stdlib-only**: No external dependencies. Safe for restricted environments.

## License

Proprietary / per your organisation.
