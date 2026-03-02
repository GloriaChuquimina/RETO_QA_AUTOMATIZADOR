@echo off

echo ==========================================
echo Iniciando Jenkins Agent - AGENTE
echo ==========================================

cd /d "E:\002_CURSOS\RETOS\RETO2\RETO_QA_AUTOMATIZADOR\reto2_jenkins"

REM Crear archivo con el secret
echo 6426854f8cd83425c86ea7205de8f6ae64bd3ec0117097a9b3ea4c29dc371513 > secret-file

REM Descargar agent.jar si no existe
if not exist agent.jar (
    curl.exe -sO http://localhost:8081/jnlpJars/agent.jar
)

REM Ejecutar agente
java -jar agent.jar -url http://localhost:8081/ -secret @secret-file -name AGENTE_RETO -webSocket -workDir "E:\002_CURSOS\RETOS\RETO2\RETO_QA_AUTOMATIZADOR\reto2_jenkins"

pause