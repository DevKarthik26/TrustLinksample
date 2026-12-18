@echo off
cd /d "%~dp0"
echo Starting Trust Link website locally (bypassing npm bin path issue)...
node "node_modules\next\dist\bin\next" dev
pause