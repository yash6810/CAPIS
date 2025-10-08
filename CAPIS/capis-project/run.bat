@echo OFF

ECHO Starting Backend Server...
start "Backend" cmd /k "cd backend && pip install -r requirements.txt && python -m uvicorn app.main:app --reload"

ECHO Starting Frontend Server...
start "Frontend" cmd /k "cd frontend && npm install && npm run dev"

ECHO Both servers are starting in separate windows.