@echo off
echo ========================================
echo    FitTrack - Starting Application
echo ========================================
echo.
echo Step 1: Starting Backend Server...
start "FitTrack Backend" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul
echo.
echo Step 2: Opening Frontend...
start index.html
echo.
echo ========================================
echo    Application Started!
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: Opening in browser...
echo.
echo Press any key to exit this window
echo (The server will keep running)
pause >nul

