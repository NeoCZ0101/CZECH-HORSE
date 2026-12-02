@echo off
setlocal
pushd "%~dp0" || exit /b 1
echo Vlastni smer - http://localhost:3010
echo Pro ukonceni stiskni Ctrl+C.
call npm.cmd run dev
set "result=%errorlevel%"
popd
if not "%result%"=="0" pause
exit /b %result%
