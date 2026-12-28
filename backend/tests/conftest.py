"""Carrega os valores falsos do exemplo para os testes do código copiado do Ditto."""

from pathlib import Path

from dotenv import load_dotenv

_BACKEND_DIR = Path(__file__).resolve().parents[1]
load_dotenv(_BACKEND_DIR / ".env.example", override=False)
