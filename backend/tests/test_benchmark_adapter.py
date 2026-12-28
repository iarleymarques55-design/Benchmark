from typing import Any

import pytest
from playwright.sync_api import Page

from app.models.enums import StepAction
from app.services.engine import benchmark_adapter
from app.services.engine import executor as executor_module
from app.services.engine.executor import StepOutcome, StepPlan, StepRunner


class FakeRunner:
    outcome: StepOutcome
    attempts: list[dict[str, Any]] = []
    element_target: Any = None
    received_plan: Any = None

    def __init__(self, _page: Page) -> None:
        self.attempts = type(self).attempts
        self.element_target = type(self).element_target

    def run(self, plan: Any) -> StepOutcome:
        type(self).received_plan = plan
        return self.outcome


class FakePage:
    def on(self, *_args: Any) -> None:
        pass


def _step() -> dict[str, Any]:
    return {
        "position": 1,
        "action": "click",
        "intent": "Enviar formulário",
        "postcondition": {"type": "none"},
        "value": None,
        "url": None,
        "irreversible": False,
        "allowed_domains": ["localhost"],
    }


def test_adapter_passes_page_saved_selector_and_step_to_existing_runner(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    saved_selector = {"role": "button", "text": "Enviar"}
    element_target = object()
    FakeRunner.outcome = StepOutcome(status="ok", layer=2, new_target={"css": "#send"})
    FakeRunner.attempts = [{"layer": 1, "status": "not_found"}, {"layer": 2, "status": "ok"}]
    FakeRunner.element_target = element_target
    monkeypatch.setattr(benchmark_adapter, "BenchmarkStepRunner", FakeRunner)
    page = object()

    result = benchmark_adapter.run_benchmark_step(page, saved_selector, _step())  # type: ignore[arg-type]

    assert FakeRunner.received_plan.targets == [saved_selector]
    assert FakeRunner.received_plan.action.value == "click"
    assert result.layer == 2
    assert result.selector == {"css": "#send"}
    assert result.element_target is element_target
    assert [attempt["layer"] for attempt in result.attempts] == [1, 2]


def test_adapter_returns_saved_selector_when_layer_one_resolves(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    saved_selector = {"role": "button", "text": "Enviar"}
    element_target = object()
    FakeRunner.outcome = StepOutcome(status="ok", layer=1, target_index=0)
    FakeRunner.attempts = [{"layer": 1, "status": "ok"}]
    FakeRunner.element_target = element_target
    monkeypatch.setattr(benchmark_adapter, "BenchmarkStepRunner", FakeRunner)

    result = benchmark_adapter.run_benchmark_step(object(), saved_selector, _step())  # type: ignore[arg-type]

    assert result.selector == saved_selector
    assert result.element_target is element_target
    assert result.attempts == [{"layer": 1, "status": "ok"}]


def test_adapter_records_each_layer_before_human_review(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(StepRunner, "_layer_one", lambda _self, _plan: None)
    monkeypatch.setattr(StepRunner, "_layer_two", lambda _self, _plan, _candidates: None)
    monkeypatch.setattr(StepRunner, "_layer_three", lambda _self, _plan: None)
    monkeypatch.setattr(
        StepRunner,
        "_ask_human",
        lambda _self, _plan, _candidates: StepOutcome(status="needs_human"),
    )
    monkeypatch.setattr(executor_module, "has_captcha", lambda _page: False)
    monkeypatch.setattr(executor_module, "take_snapshot", lambda _page: [])
    monkeypatch.setattr(executor_module.matcher, "rank", lambda *_args: [])
    monkeypatch.setattr(executor_module.postcondition, "VERIFIABLE_TYPES", {"verified"})
    plan = StepPlan(
        position=1,
        action=StepAction.CLICK,
        intent="Pressionar envio",
        postcondition={"type": "verified"},
        value=None,
        url=None,
        irreversible=False,
        targets=[{"role": "button", "text": "Enviar"}],
        allowed_domains=["localhost"],
    )

    runner = benchmark_adapter.BenchmarkStepRunner(FakePage())  # type: ignore[arg-type]
    outcome = runner.run(plan)

    assert outcome.status == "needs_human"
    assert runner.attempts == [
        {"layer": 1, "status": "not_resolved"},
        {"layer": 2, "status": "not_resolved"},
        {"layer": 3, "status": "not_resolved"},
        {"layer": 4, "status": "needs_human"},
    ]


def test_runner_returns_the_locator_that_performed_the_action(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    element_target = object()
    monkeypatch.setattr(StepRunner, "_perform", lambda _self, _element, _plan: (True, None))
    runner = benchmark_adapter.BenchmarkStepRunner(FakePage())  # type: ignore[arg-type]

    runner._perform(element_target, None)  # type: ignore[arg-type]

    assert runner.element_target is element_target
