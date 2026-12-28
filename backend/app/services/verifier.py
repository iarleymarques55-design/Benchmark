"""Classify benchmark results by observed test status and the portal truth marker."""

from dataclasses import dataclass
from typing import Literal

BenchmarkOutcome = Literal["passou_certo", "falhou", "passou_errado"]


@dataclass(frozen=True, slots=True)
class VerificationResult:
    outcome: BenchmarkOutcome
    expected_element: str
    actual_element: str | None
    test_passed: bool


def verify_result(
    *,
    expected_element: str,
    actual_element: str | None,
    test_passed: bool,
) -> VerificationResult:
    """Report wrong-target success only when the actual target was observed."""
    if not expected_element:
        raise ValueError("O elemento esperado precisa ser informado.")

    if not test_passed or not actual_element:
        outcome: BenchmarkOutcome = "falhou"
    elif actual_element == expected_element:
        outcome = "passou_certo"
    else:
        outcome = "passou_errado"

    return VerificationResult(
        outcome=outcome,
        expected_element=expected_element,
        actual_element=actual_element,
        test_passed=test_passed,
    )
