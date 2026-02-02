@echo off
echo 🩸 BLOOD DONATION SYSTEM
echo =========================
echo Server starting on: http://localhost:3000
echo Default login: admin / admin123
echo.
echo Press Ctrl+C to stop the server
echo =========================
cd /d %~dp0
npm start
pause