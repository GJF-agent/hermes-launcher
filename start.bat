@echo off
echo ========================================
echo   Hermes Agent 远程启动器
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] 启动服务器...
start "Hermes Server" node server.js

echo [2/2] 启动 ngrok...
echo.
echo 请在新窗口中查看 ngrok 地址
echo 手机访问该地址即可远程启动 Hermes
echo.
ngrok http 8080

pause
