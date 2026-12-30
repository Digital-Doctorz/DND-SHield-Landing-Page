@echo off
title DND Shield India - Landing Page
cd /d "%~dp0"

echo ============================================
echo   DND Shield India - Landing Page Server
echo   URL: http://localhost:3002
echo ============================================
echo.

REM Free port 3002 if another process is using it
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3002" ^| findstr "LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
)

if not exist ".next\BUILD_ID" (
    echo Building production bundle first...
    call npm run build
    if errorlevel 1 (
        echo Build failed. Please check errors above.
        pause
        exit /b 1
    )
)

echo Starting server... (Keep this window open)
start "" "http://localhost:3002"
call npm run start
pause
