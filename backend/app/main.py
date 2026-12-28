"""API entry point for the Benchmark backend."""

from fastapi import FastAPI

app = FastAPI(
    title="Benchmark API",
    description="API inicial do projeto Benchmark.",
    version="0.1.0",
    openapi_tags=[
        {
            "name": "Health",
            "description": "Verificação de disponibilidade da API.",
        }
    ],
)


@app.get(
    "/health",
    tags=["Health"],
    summary="Verificar se a API está ativa",
    description="Confirma que o processo da API está respondendo.",
)
def health_check() -> dict[str, str]:
    """Return the API process health status."""
    return {"status": "ok"}
