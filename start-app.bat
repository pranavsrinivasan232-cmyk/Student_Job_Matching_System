@echo off
cd /d "%~dp0"
echo Starting Student Skill ^& Job Matching System on http://localhost:5173/ ...
start "" http://localhost:5173/
npm run dev
pause
