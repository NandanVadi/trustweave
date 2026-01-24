"""
Activity ingestion and normalization.

Accepts raw activity dicts from upstream systems (fintech, AA, etc.),
validates required fields, and produces a canonical normalized form.
All downstream modules consume only normalized activities.
"""

from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any


REQUIRED = ("user_id", "action", "timestamp")
OPTIONAL = ("resource", "metadata", "source", "ip", "user_agent")


@dataclass(frozen=True)
class NormalizationResult:
    """Result of normalizing a raw activity."""

    ok: bool
    activity: dict[str, Any] | None
    error: str | None


def normalize(raw: dict[str, Any]) -> NormalizationResult:
    """
    Ingest raw activity and produce a normalized dict.

    Required: user_id (str), action (str), timestamp (ISO 8601 or epoch).
    Optional: resource, metadata, source, ip, user_agent. Extras are kept in metadata.
    """
    if not isinstance(raw, dict):
        return NormalizationResult(ok=False, activity=None, error="Activity must be a dict")

    missing = [k for k in REQUIRED if k not in raw or raw[k] is None]
    if missing:
        return NormalizationResult(
            ok=False, activity=None, error=f"Missing required fields: {', '.join(missing)}"
        )

    user_id = raw["user_id"]
    action = raw["action"]
    ts = raw["timestamp"]

    if not isinstance(user_id, str) or not user_id.strip():
        return NormalizationResult(ok=False, activity=None, error="user_id must be a non-empty string")
    if not isinstance(action, str) or not action.strip():
        return NormalizationResult(ok=False, activity=None, error="action must be a non-empty string")

    ts_val = _parse_timestamp(ts)
    if ts_val is None:
        return NormalizationResult(
            ok=False, activity=None,
            error="timestamp must be ISO 8601 string or numeric epoch seconds"
        )

    out: dict[str, Any] = {
        "user_id": user_id.strip(),
        "action": action.strip().lower(),
        "timestamp": ts_val,
        "timestamp_iso": ts_val.isoformat(),
    }

    for k in OPTIONAL:
        if k in raw and raw[k] is not None:
            out[k] = raw[k]

    # Preserve any extra keys in metadata for traceability
    extras = {k: v for k, v in raw.items() if k not in REQUIRED and k not in OPTIONAL}
    if extras:
        existing = out.get("metadata")
        base = dict(existing) if isinstance(existing, dict) else {}
        base["_ingestion_extras"] = extras
        out["metadata"] = base
    elif "metadata" not in out:
        out["metadata"] = {}

    return NormalizationResult(ok=True, activity=out, error=None)


def _parse_timestamp(ts: Any) -> datetime | None:
    if isinstance(ts, (int, float)):
        try:
            return datetime.fromtimestamp(float(ts), tz=timezone.utc)
        except (ValueError, OSError):
            return None
    if isinstance(ts, str):
        try:
            # Support ISO-like formats; assume UTC if no tz
            parsed = datetime.fromisoformat(ts.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=timezone.utc)
            return parsed
        except ValueError:
            return None
    return None
