@echo off
setlocal

echo Starting HopeWorks NGO locally...
echo.

start "HopeWorks Backend" cmd /k "cd /d %~dp0backend && npm install && npm start"
start "HopeWorks Frontend" cmd /k "cd /d %~dp0frontend && npm install && npm start"

echo Open http://localhost:3000 after both terminals finish starting.
echo.
pause
