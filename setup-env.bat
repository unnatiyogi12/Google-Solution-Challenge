@echo off
setlocal

echo ============================================
echo HopeWorks NGO - Environment Setup
echo ============================================
echo.

if not exist backend\.env (
  copy backend\.env.example backend\.env >nul
  echo Created backend\.env from template.
) else (
  echo backend\.env already exists.
)

if not exist frontend\.env (
  copy frontend\.env.example frontend\.env >nul
  echo Created frontend\.env from template.
) else (
  echo frontend\.env already exists.
)

echo.
echo Opening env files in Notepad...
start "" notepad backend\.env
start "" notepad frontend\.env

echo.
echo Paste shared values, save both files, then close Notepad.
echo After that, run run-local.bat
echo.
pause
