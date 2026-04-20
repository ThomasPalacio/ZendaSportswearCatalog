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

start http://localhost:3000/zenda_sportswear_catalog_single_page.html

npx serve -l 3000 .
