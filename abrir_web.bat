@echo off
echo.
echo ====================================================
echo INICIANDO ZENDA CATALOG (SERVIDOR LOCAL)
echo ====================================================
echo.
echo IMPORTANTE: No cierres esta ventana negra mientras estes usando el catalogo.
echo.
echo Abriendo tu navegador...
echo.

start http://localhost:3000/

npx serve -l 3000 .
