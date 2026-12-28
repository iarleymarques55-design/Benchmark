from app.services.verifier import verify_result


def test_expected_target_and_success_is_passou_certo() -> None:
    result = verify_result(
        expected_element="exportar-pdf",
        actual_element="exportar-pdf",
        test_passed=True,
    )

    assert result.outcome == "passou_certo"


def test_failed_test_is_falhou_even_when_target_matches() -> None:
    result = verify_result(
        expected_element="exportar-pdf",
        actual_element="exportar-pdf",
        test_passed=False,
    )

    assert result.outcome == "falhou"


def test_green_test_on_another_target_is_passou_errado() -> None:
    result = verify_result(
        expected_element="exportar-pdf",
        actual_element="suporte",
        test_passed=True,
    )

    assert result.outcome == "passou_errado"


def test_missing_truth_marker_is_not_claimed_as_passou_errado() -> None:
    result = verify_result(
        expected_element="exportar-pdf",
        actual_element=None,
        test_passed=True,
    )

    assert result.outcome == "falhou"
