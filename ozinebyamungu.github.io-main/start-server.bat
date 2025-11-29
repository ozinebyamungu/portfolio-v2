@echo off
echo Starting local server on http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.
powershell.exe -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"
pause

