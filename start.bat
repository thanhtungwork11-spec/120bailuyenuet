@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong web Luyen Bai Tap Python tai http://localhost:8085 ...
start "" "http://localhost:8085"
python -m http.server 8085
