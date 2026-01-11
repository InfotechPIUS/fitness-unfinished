@echo off
echo ========================================
echo    FitTrack - Fitness Tracker App
echo ========================================
echo.
echo Starting Backend Server...
echo.
cd backend
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)
echo.
echo Starting server on http://localhost:3000
echo.
call npm start

