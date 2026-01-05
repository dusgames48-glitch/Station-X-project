@echo off
echo ========================================
echo   StationX - Limpando Projeto
echo ========================================
echo.

echo Parando processos Node.js...
taskkill /F /IM node.exe >nul 2>&1

echo.
echo Removendo node_modules...
if exist "node_modules" (
    rmdir /s /q node_modules
    echo node_modules removido!
)

echo.
echo Removendo cache do npm...
call npm cache clean --force

echo.
echo Limpeza concluida!
echo.
echo Execute "npm install" e depois "npm run dev" para reiniciar.
echo.
pause

