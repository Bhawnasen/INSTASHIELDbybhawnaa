# InstaShield AI Boot Script
# Double-click or run this script from PowerShell to start both servers.

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "🛡️  BOOTING INSTASHIELD AI SOCIAL SECURITY DECK" -ForegroundColor Magenta
Write-Host "=============================================" -ForegroundColor Cyan

# Check if Python is installed
if (Get-Command "python" -ErrorAction SilentlyContinue) {
    Write-Host "[SYSTEM] Python detected. Booting FastAPI backend console..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '🛡️ Starting InstaShield API Backend...' -ForegroundColor Cyan; cd '$PSScriptRoot\backend'; python -m pip install -r requirements.txt; uvicorn app:app --reload --port 8000"
} else {
    Write-Warning "[ALERT] Python is not installed or not in system PATH. Cannot launch backend."
}

# Check if npm is installed
if (Get-Command "npm" -ErrorAction SilentlyContinue) {
    Write-Host "[SYSTEM] Node/npm detected. Booting Vite frontend console..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '🛡️ Starting InstaShield Frontend...' -ForegroundColor Cyan; cd '$PSScriptRoot\frontend'; npm install; npm run dev"
} else {
    Write-Warning "[ALERT] Node/npm is not installed or not in system PATH. Cannot launch frontend."
}

Write-Host "---------------------------------------------"
Write-Host "[OK] Launcher dispatched. Keep console windows open during presentations." -ForegroundColor Cyan
Write-Host "API Gateway: http://localhost:8000" -ForegroundColor Gray
Write-Host "Frontend App: http://localhost:5173" -ForegroundColor Gray
Write-Host "=============================================" -ForegroundColor Cyan
