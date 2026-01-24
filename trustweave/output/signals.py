"""
Trust signal output.

Builds a structured trust signal from normalized activity and evaluation findings.
Suitable for downstream consumers (APIs, audit logs, AA/fintech pipelines).
"""

from typing import Any

from trustweave.engine.evaluator import Finding


def _risk_level_from_findings(findings: list[Finding]) -> str:
    """Derive overall risk level from findings. Deterministic: high > medium > low."""
    if not findings:
        return "low"
    severities = {f.severity for f in findings}
    if "high" in severities:
        return "high"
    if "medium" in severities:
        return "medium"
    return "low"


def build_signal(
    activity: dict[str, Any],
    findings: list[Finding],
    *,
    include_activity: bool = True,
) -> dict[str, Any]:
    """
    Produce a trust signal dict from normalized activity and evaluation findings.

    Keys: risk_level, findings (each with rule_id, severity, explanation),
    activity_id, and optionally the full normalized activity.
    """
    out: dict[str, Any] = {
        "risk_level": _risk_level_from_findings(findings),
        "findings": [
            {"rule_id": f.rule_id, "severity": f.severity, "explanation": f.explanation}
            for f in findings
        ],
    }

    # Stable reference for correlation (user + action + timestamp)
    user_id = activity.get("user_id", "")
    action = activity.get("action", "")
    ts = activity.get("timestamp_iso") or activity.get("timestamp", "")
    if not isinstance(ts, str) and hasattr(ts, "isoformat"):
        ts = ts.isoformat()
    else:
        ts = str(ts)
    out["activity_id"] = f"{user_id}|{action}|{ts}"

    if include_activity:
        out["activity"] = activity

    return out
