@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong web Luyen Bai Tap Python (kem Cloud Auth API) tai http://127.0.0.1:8085 ...
start "" "http://127.0.0.1:8085"
python server.py
