"""
Rule-based risk evaluation engine.

Deterministic, explainable rules over normalized activities.
Each rule returns zero or more findings (rule_id, severity, explanation).
No ML; all logic is auditable.
"""

from dataclasses import dataclass
from datetime import datetime, time, timezone
from typing import Any, Callable

from trustweave.ingestion.normalizer import NormalizationResult


@dataclass(frozen=True)
class Finding:
    """Single risk finding from a rule."""

    rule_id: str
    severity: str  # "low" | "medium" | "high"
    explanation: str


RuleFn = Callable[[dict[str, Any]], list[Finding]]


def _rule_off_hours(activity: dict[str, Any]) -> list[Finding]:
    """Flag activity between 02:00 and 05:00 UTC as off-hours (low risk)."""
    ts = activity.get("timestamp")
    if not isinstance(ts, datetime):
        return []
    t = ts.time() if ts.tzinfo else ts.replace(tzinfo=timezone.utc).time()
    if time(2, 0) <= t <= time(5, 0):
        return [Finding("off_hours", "low", "Activity in off-hours window (02:00–05:00 UTC).")]
    return []


def _rule_high_sensitivity_action(activity: dict[str, Any]) -> list[Finding]:
    """Flag high-sensitivity actions (e.g. consent revoke, bulk export) as medium risk."""
    action = (activity.get("action") or "").strip().lower()
    high = {"consent_revoke", "bulk_export", "consent_pause", "data_delete"}
    if action in high:
        return [Finding(
            "high_sensitivity_action",
            "medium",
            f"High-sensitivity action '{action}' requires additional verification.",
        )]
    return []


def _rule_missing_resource_for_consent(activity: dict[str, Any]) -> list[Finding]:
    """Consent-related actions should have resource context; missing → medium risk."""
    action = (activity.get("action") or "").strip().lower()
    if "consent" not in action:
        return []
    if not activity.get("resource"):
        return [Finding(
            "missing_resource_consent",
            "medium",
            "Consent-related action has no resource identifier.",
        )]
    return []


def _rule_missing_source(activity: dict[str, Any]) -> list[Finding]:
    """Missing source/origin → low risk; useful for AA traceability."""
    if activity.get("source"):
        return []
    return [Finding(
        "missing_source",
        "low",
        "Activity has no source/origin identifier; traceability reduced.",
    )]


RULES: list[RuleFn] = [
    _rule_off_hours,
    _rule_high_sensitivity_action,
    _rule_missing_resource_for_consent,
    _rule_missing_source,
]


def evaluate(normalized: dict[str, Any]) -> list[Finding]:
    """
    Run all rules on a normalized activity. Returns aggregated findings.
    """
    findings: list[Finding] = []
    for rule in RULES:
        findings.extend(rule(normalized))
    return findings


def evaluate_from_ingestion(result: NormalizationResult) -> list[Finding]:
    """
    Run evaluation only when ingestion succeeded; otherwise return empty.
    """
    if not result.ok or not result.activity:
        return []
    return evaluate(result.activity)
