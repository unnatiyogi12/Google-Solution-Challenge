@echo off
setlocal

echo Starting HopeWorks NGO locally...
echo.

if exist frontend\node_modules (
  set FRONTEND_CMD=npm start
) else (
  set FRONTEND_CMD=npm install ^&^& npm start
)

if exist backend\.env (
  if exist backend\node_modules (
    set BACKEND_CMD=npm start
  ) else (
    set BACKEND_CMD=npm install ^&^& npm start
  )
  start "HopeWorks Backend" cmd /k "cd /d %~dp0backend && %BACKEND_CMD%"
) else (
  echo backend\.env not found, so backend is skipped.
  echo App will still work in guest mode from frontend.
  echo.
)

start "HopeWorks Frontend" cmd /k "cd /d %~dp0frontend && %FRONTEND_CMD%"

echo Open http://localhost:3000 after both terminals finish starting.
echo.
pause
