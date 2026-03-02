npx wdio run wdio.conf.js --spec test/specs/ui/*.js

1. Instalar Allure Reporter

En tu proyecto ejecuta:

npm install @wdio/allure-reporter --save-dev

Y también necesitas el comando de Allure:

npm install -g allure-commandline --save-dev

O sin global:

npm install allure-commandline --save-dev

2. Configurar wdio.conf.js

En tu archivo de configuración agrega el reporter:

reporters: [
    'spec',
    ['allure', {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
    }]

3. Ejecutar las pruebas
npx wdio run wdio.conf.js

Después de ejecutar, verás la carpeta:

allure-results/

4. Generar el reporte HTML

Si instalaste global:

allure generate allure-results --clean
allure open

Si no es global:

npx allure generate allure-results --clean
npx allure open

Extra: Agregar screenshots automáticos en fallo

En wdio.conf.js:

afterTest: async function(test, context, { error }) {
    if (error) {
        await browser.takeScreenshot();
    }
}