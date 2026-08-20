@echo off
echo Yerli server isledilir...
start http://localhost:8000
python -m http.server 8000
