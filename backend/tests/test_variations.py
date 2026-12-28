from app.services.variations.layout import layout_for_seed
from tests.fixtures import portal as portal_fixture
from tests.fixtures.portal import Portal


def test_same_seed_generates_the_same_layout() -> None:
    assert layout_for_seed(2026) == layout_for_seed(2026)
    assert Portal(seed=2026).layout == Portal(seed=2026).layout


def test_seed_selects_layout_deterministically() -> None:
    assert layout_for_seed(0) == "original"
    assert layout_for_seed(1) == "renomeado"
    assert layout_for_seed(2) == "menu"


def test_download_targets_have_hidden_truth_markers() -> None:
    layouts_with_downloads = [
        markup for markup in portal_fixture._EXPORT_LAYOUTS.values() if "/baixar.pdf" in markup
    ]

    assert layouts_with_downloads
    assert all('data-truth="' in markup for markup in layouts_with_downloads)
