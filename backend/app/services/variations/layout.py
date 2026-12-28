"""Reproducible portal layouts selected from a benchmark seed."""

_SEEDED_LAYOUTS = (
    "original",
    "renomeado",
    "menu",
    "ambiguo",
    "trocado",
    "captcha",
    "vazio",
)


def layout_for_seed(seed: int) -> str:
    """Return the same known portal variation for a given integer seed."""
    return _SEEDED_LAYOUTS[seed % len(_SEEDED_LAYOUTS)]
