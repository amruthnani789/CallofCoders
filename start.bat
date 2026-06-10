@echo off
echo Starting Call of Coders...
echo.

cd /d "%~dp0backend"
start "COC Backend" cmd /k "node src/index.js"

timeout /t 2 /nobreak >nul

cd /d "%~dp0frontend"
start "COC Frontend" cmd /k "npm run dev"

echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
pause
