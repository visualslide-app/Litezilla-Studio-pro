@echo off
cd /d "%~dp0"
git add .
set /p msg="Mensaje del commit (Enter para 'Actualizacion automatica'): "
if "%msg%"=="" set msg=Actualizacion automatica
git commit -m "%msg%"
git push
echo.
echo Listo. Presiona una tecla para cerrar...
pause >nul