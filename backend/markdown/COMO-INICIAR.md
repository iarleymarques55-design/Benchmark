COMO EU FICO C0M PREGUIÇA DE DIGITAR COMANDOS VOU COLAR ALGUNS AQ TA OK?

Frontend:
--> npm.cmd run dev

backend:
--> No venv: Set-ExecutionPolicy -Scope Process Bypass; .\Scripts\Activate.ps1
--> No backend para testes: python -m pytest .. -q -p no:cacheprovider
--> para ligar o backend: python -m uvicorn app.main:app --reload --app-dir backend

Docker:
--> docker compose --build