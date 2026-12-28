from typing import Any

import pytest

from app.services.engine import browser, executor
from app.services.engine.executor import StepRunner


class FakeContext:
    timeout_ms: int | None = None

    def set_default_timeout(self, timeout_ms: int) -> None:
        self.timeout_ms = timeout_ms

    def route(self, *_args: object) -> None:
        pass

    def on(self, *_args: object) -> None:
        pass


class FakeBrowser:
    def __init__(self) -> None:
        self.context = FakeContext()

    def new_context(self, **_kwargs: Any) -> FakeContext:
        return self.context


class FakeRequest:
    resource_type = "fetch"
    method = "GET"
    url = "http://localhost/events"


def test_browser_context_uses_configured_step_timeout(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(browser.settings, "step_timeout_ms", 4321)
    fake_browser = FakeBrowser()

    browser.new_guarded_context(fake_browser, ["localhost"])  # type: ignore[arg-type]

    assert fake_browser.context.timeout_ms == 4321


def test_long_lived_get_connection_does_not_hold_the_step(monkeypatch: pytest.MonkeyPatch) -> None:
    request = FakeRequest()
    runner = StepRunner.__new__(StepRunner)
    runner._pending_requests = {request: 0.0}
    runner._background_reads = set()
    runner._action_started = 0.0
    monkeypatch.setattr(executor.time, "monotonic", lambda: 2.0)

    assert runner._waiting_for_site() is False
    assert "http://localhost/events" in runner._background_reads
