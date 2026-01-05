@echo off
echo ========================================
echo   StationX - Iniciando Servidor
echo ========================================
echo.

REM Verificar se node_modules existe
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install
    echo.
)

REM Verificar se a porta esta em uso
echo Verificando porta 5173...
netstat -ano | findstr :5173 >nul
if %errorlevel% == 0 (
    echo AVISO: Porta 5173 ja esta em uso!
    echo Tentando liberar a porta...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173') do (
        echo Matando processo %%a
        taskkill /PID %%a /F >nul 2>&1
    )
    timeout /t 2 >nul
)

echo.
echo Iniciando servidor de desenvolvimento...
echo.
echo Aguarde a mensagem "ready" antes de abrir o navegador!
echo.
call npm run dev

pause

