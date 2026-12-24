@echo off
cd /d "%~dp0"
rem Ef sidan er thegar i gangi er hun bara opnud i vafranum.
curl.exe -s -m 3 http://localhost:5173/src/main.tsx | findstr /c:"heim/Heim" >nul
if not errorlevel 1 (
  start "" http://localhost:5173/
  exit /b
)
call npm.cmd run dev -- --open
pause
