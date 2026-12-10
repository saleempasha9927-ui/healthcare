Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "          Starting MindCare AI Platform            " -ForegroundColor Cyan
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""

$root = $PSScriptRoot

Write-Host "[1/3] Launching Python ML Service on http://localhost:5001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\ml-service'; .\venv\Scripts\python.exe app.py"

Start-Sleep -Seconds 2

Write-Host "[2/3] Launching Node.js Backend on http://localhost:5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend'; npm start"

Start-Sleep -Seconds 2

Write-Host "[3/3] Launching Vite React Frontend on http://localhost:5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\frontend'; npm run dev"

Write-Host ""
Write-Host "===================================================" -ForegroundColor Green
Write-Host "All services launched successfully!" -ForegroundColor Green
Write-Host "- Frontend:   http://localhost:5173" -ForegroundColor White
Write-Host "- Backend:    http://localhost:5000" -ForegroundColor White
Write-Host "- ML Service: http://localhost:5001" -ForegroundColor White
Write-Host "===================================================" -ForegroundColor Green
