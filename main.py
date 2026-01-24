#!/usr/bin/env python3
"""
TrustWeave — single entry point.

Runs the full flow: ingest → normalize → evaluate → trust signal.
Usage:
  python main.py              # Run built-in examples
  python main.py <path.json>  # Process activities from JSON file (CI-friendly)
"""

import json
import sys
from pathlib import Path

from trustweave.ingestion import normalize
from trustweave.engine import evaluate
from trustweave.output import build_signal


def run_one(raw: dict) -> dict | None:
    """Process a single raw activity through the full pipeline. Returns trust signal or None on ingest failure."""
    result = normalize(raw)
    if not result.ok:
        return {"error": result.error, "activity": raw}

    findings = evaluate(result.activity)
    signal = build_signal(result.activity, findings, include_activity=False)
    return signal


def run_examples() -> None:
    """Run built-in example activities and print trust signals."""
    examples = [
        {
            "user_id": "user_aa_001",
            "action": "consent_revoke",
            "timestamp": "2025-01-25T03:30:00Z",
            "resource": "fip_xyz",
        },
        {
            "user_id": "user_aa_002",
            "action": "consent_grant",
            "timestamp": "2025-01-25T14:00:00Z",
            "source": "mobile_app",
        },
        {
            "user_id": "user_aa_003",
            "action": "bulk_export",
            "timestamp": "2025-01-25T04:15:00Z",
        },
    ]

    print("TrustWeave — example run\n")
    for i, raw in enumerate(examples, 1):
        out = run_one(raw)
        print(f"--- Activity {i} ---")
        print(json.dumps(out, indent=2, default=str))
        print()


def run_file(path: Path) -> None:
    """Process activities from a JSON file. Expects a list of activity dicts."""
    text = path.read_text()
    data = json.loads(text)
    if not isinstance(data, list):
        data = [data]

    for i, raw in enumerate(data):
        if not isinstance(raw, dict):
            print(json.dumps({"error": "Activity must be a dict", "index": i}))
            continue
        out = run_one(raw)
        print(json.dumps(out, default=str))


def main() -> None:
    if len(sys.argv) < 2:
        run_examples()
        return

    p = Path(sys.argv[1])
    if not p.exists():
        print(f"Error: file not found: {p}", file=sys.stderr)
        sys.exit(1)
    run_file(p)


if __name__ == "__main__":
    main()
