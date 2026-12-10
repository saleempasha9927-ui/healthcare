@echo off
title MindCare AI Launcher
echo ===================================================
echo           Starting MindCare AI Platform
echo ===================================================
echo.

echo [1/3] Launching Python ML Service on http://localhost:5001...
start "MindCare - Python ML Service (5001)" cmd /k "cd /d ml-service && venv\Scripts\python.exe app.py"

timeout /t 2 /nobreak >nul

echo [2/3] Launching Node.js Backend on http://localhost:5000...
start "MindCare - Express Backend (5000)" cmd /k "cd /d backend && npm start"

timeout /t 2 /nobreak >nul

echo [3/3] Launching Vite React Frontend on http://localhost:5173...
start "MindCare - React Frontend (5173)" cmd /k "cd /d frontend && npm run dev"

echo.
echo ===================================================
echo All services launched!
echo - Frontend:   http://localhost:5173
echo - Backend:    http://localhost:5000
echo - ML Service: http://localhost:5001
echo ===================================================
pause
