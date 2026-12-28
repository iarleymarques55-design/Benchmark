"""Stable adapter from benchmark steps to the Ditto repair engine."""

from collections.abc import Mapping
from dataclasses import dataclass
from typing import Any

from playwright.sync_api import Download, Locator, Page

from app.models.enums import CaptureKind, StepAction
from app.services.engine import matcher
from app.services.engine.executor import StepOutcome, StepPlan, StepRunner


@dataclass(slots=True)
class BenchmarkStepResult:
    layer: int | None
    selector: dict[str, Any] | None
    element_target: Locator | None
    attempts: list[dict[str, Any]]
    status: str
    message: str


class BenchmarkStepRunner(StepRunner):
    """Observe layer outcomes around StepRunner without changing its repair behavior."""

    def __init__(self, page: Page) -> None:
        self.attempts: list[dict[str, Any]] = []
        self.element_target: Locator | None = None
        super().__init__(page)

    def _record(self, layer: int, outcome: StepOutcome | None) -> StepOutcome | None:
        attempt: dict[str, Any] = {
            "layer": layer,
            "status": outcome.status if outcome is not None else "not_resolved",
        }
        if outcome is not None and outcome.new_target is not None:
            attempt["selector"] = outcome.new_target
        self.attempts.append(attempt)
        return outcome

    def _layer_one(self, plan: StepPlan) -> StepOutcome | None:
        outcome = super()._layer_one(plan)
        self._record(1, outcome)
        return outcome

    def _layer_two(self, plan: StepPlan, candidates: list[matcher.Candidate]) -> StepOutcome | None:
        outcome = super()._layer_two(plan, candidates)
        self._record(2, outcome)
        return outcome

    def _layer_three(self, plan: StepPlan) -> StepOutcome | None:
        outcome = super()._layer_three(plan)
        self._record(3, outcome)
        return outcome

    def _ask_human(self, plan: StepPlan, candidates: list[matcher.Candidate]) -> StepOutcome:
        outcome = super()._ask_human(plan, candidates)
        self._record(4, outcome)
        return outcome

    def _perform(self, element: Locator, plan: StepPlan) -> tuple[bool, Download | None]:
        passed, download = super()._perform(element, plan)
        if passed:
            self.element_target = element
        return passed, download

    def run(self, plan: StepPlan) -> StepOutcome:
        self.attempts.clear()
        self.element_target = None
        outcome = super().run(plan)
        if outcome.help_kind is not None and (not self.attempts or self.attempts[-1]["layer"] != 4):
            self._record(4, outcome)
        if outcome.status == "ok" and self.element_target is None:
            self.element_target = self.page.locator(":focus")
        return outcome


def _selected_target(outcome: StepOutcome, targets: list[dict[str, Any]]) -> dict[str, Any] | None:
    if outcome.new_target is not None:
        return outcome.new_target
    if outcome.target_index is not None and 0 <= outcome.target_index < len(targets):
        return targets[outcome.target_index]
    if outcome.status == "ok" and outcome.layer == 1:
        return targets[0]
    return None


def run_benchmark_step(
    page: Page,
    saved_selector: Mapping[str, Any],
    step: Mapping[str, Any],
) -> BenchmarkStepResult:
    """Run one benchmark step and expose stable repair metadata to the API layer."""
    targets = [dict(saved_selector)]
    capture_kind_value = step.get("capture_kind")
    plan = StepPlan(
        position=int(step.get("position", 1)),
        action=StepAction(str(step["action"])),
        intent=str(step["intent"]),
        postcondition=dict(step.get("postcondition", {"type": "none"})),
        value=step.get("value"),
        url=step.get("url"),
        irreversible=bool(step.get("irreversible", False)),
        targets=targets,
        allowed_domains=[str(domain) for domain in step.get("allowed_domains", [])],
        secrets=[str(secret) for secret in step.get("secrets", [])],
        capture_kind=CaptureKind(str(capture_kind_value)) if capture_kind_value else None,
        has_recorded_login=bool(step.get("has_recorded_login", False)),
    )
    runner = BenchmarkStepRunner(page)
    outcome = runner.run(plan)
    return BenchmarkStepResult(
        layer=outcome.layer,
        selector=_selected_target(outcome, targets),
        element_target=runner.element_target,
        attempts=runner.attempts.copy(),
        status=outcome.status,
        message=outcome.message,
    )
