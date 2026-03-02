import allure from '@wdio/allure-reporter';
describe('Page-Store', () => {

    beforeEach(async () => {
        await browser.url('https://www.demoblaze.com/index.html');
        //allure.addStep('Abrir pagina de login');
        await browser.maximizeWindow();           // ← ayuda mucho en estabilidad visual
        allure.addStep('Abrir página principal');
    });

    // --------------------------------------------------
    // Función auxiliar para esperar y manejar alertas
    // --------------------------------------------------
    async function waitAndHandleAlert(expectedTextPart, timeout = 10000) {
        let alertText = '';
        try {
            await browser.waitUntil(async () => {
                try {
                    alertText = await browser.getAlertText();
                    return alertText.includes(expectedTextPart);
                } catch (e) {
                    return false;
                }
            }, {
                timeout,
                interval: 250,                    // más frecuente que 300
                timeoutMsg: `No apareció alerta con "${expectedTextPart}" en ${timeout}ms`
            });

            console.log('ALERTA detectada:', alertText);
            await browser.acceptAlert().catch(() => {
                console.log('Alerta ya se cerró sola o no se pudo aceptar');
            });

            return alertText;
        } catch (err) {
            const screenshot = await browser.takeScreenshot();
            allure.addAttachment(
                'Fallo esperando alerta - screenshot',
                Buffer.from(screenshot, 'base64'),
                'image/png'
            );
            throw err;
        }
    }

    it('Registro de Usuario', async () => {

        allure.addSeverity('CRITICAL');
        allure.addFeature('Login');
        allure.addStory('Login Exitoso');

        await $('a=Sign up').click();

        const modal = await $('#signInModal');
        await modal.waitForDisplayed({ timeout: 5000 });

        const randomUser = 'user' + Date.now();
        await $('#sign-username').setValue(randomUser);
        allure.addStep('Ingresar user:');
        await $('#sign-password').setValue('gchuquimia123');
        allure.addStep('Ingresar password');
        
        /*const screenshotBefore =await browser.takeScreenshot();
         allure.addAttachment(
            'Screenshot antes del login',
            Buffer.from(screenshotBefore,'base64'),
            'image/png'
         );

        const sendBtn = await $('#signInModal button[onclick="register()"]');
        await sendBtn.waitForClickable({ timeout: 10000 });
        await sendBtn.click();
        
        let alertText = '';

        try {
            await browser.waitUntil(async () => {
                try {
                    alertText = await browser.getAlertText();
                    return alertText.includes('Thanks');
                } catch {
                    return false;
                }
            }, {
                timeout: 12000,
                interval: 300
            });

            console.log('ALERTA detectada:', alertText);
            expect(alertText).toContain('Sign up successful!!');

            // Aceptamos con try-catch porque puede cerrarse sola
            try {
                await browser.acceptAlert();
            } catch (acceptErr) {
                console.log('No se pudo aceptar alerta (posiblemente ya cerrada auto):', acceptErr.message);
            }

        } catch (waitErr) {
            console.log('Fallo esperando alerta de contacto');
            throw waitErr;
        }
                
        //expect(alertText).toContain('Sign up successful!!');
        const screenshotAfter =await browser.takeScreenshot();
         allure.addAttachment(
            'Screenshot despues del login',
            Buffer.from(screenshotAfter,'base64'),
            'image/png'
        );
        
        await browser.acceptAlert();*/
       /* allure.addStep(`Usuario generado: ${randomUser}`);

        // Screenshot antes
        const before = await browser.takeScreenshot();
        allure.addAttachment('Antes de registrar', Buffer.from(before, 'base64'), 'image/png');

        // Hacer clic en botón de registro
        const registerBtn = await $('#signInModal button[onclick="register()"]');
        await registerBtn.waitForClickable({ timeout: 8000 });
        await registerBtn.click();

        // Esperar alerta específica de registro
        const alertText = await waitAndHandleAlert('This user already exist.', 12000);

        expect(alertText).toContain('This user already exist.');

        // Screenshot después
        const after = await browser.takeScreenshot();
        allure.addAttachment('Después de registrar', Buffer.from(after, 'base64'), 'image/png');*/
        //await browser.acceptAlert();


    })

    it('Envio de Mensajes', async () => {

        allure.addSeverity('Stephany_pruebas');
        allure.addFeature('Prueba de login fallido');
        allure.addStory('Abrir pagina de login falla');

        await $('a=Contact').click();

        const modal = await $('#exampleModal');
        await modal.waitForDisplayed({ timeout: 5000 });

        await $('#recipient-email').setValue('pruebas@gmail.com');
            allure.addStep('Ingresar EMAIL:');
        await $('#recipient-name').setValue('Stephany Chuquimia');
             allure.addStep('Ingresar NAME:');
        await $('#message-text').setValue('Ajustes de búsqueda en el sitio...');
            allure.addStep('Ingresar MENSAJE:');

        // Screenshot antes
        const before = await browser.takeScreenshot();
        allure.addAttachment('Antes de enviar mensaje', Buffer.from(before, 'base64'), 'image/png');

        // Enviar
        const sendBtn = await $('#exampleModal .btn-primary');
        await sendBtn.waitForClickable({ timeout: 8000 });
        await sendBtn.click();

        // Esperar alerta de éxito
       /* const alertText = await waitAndHandleAlert('Thanks for the message!!', 10000);

        expect(alertText).toContain('Thanks for the message!!');

        // Screenshot después
        const after = await browser.takeScreenshot();
        allure.addAttachment('Después de enviar mensaje', Buffer.from(after, 'base64'), 'image/png');*/
    
        /*const screenshotBefore =await browser.takeScreenshot();
        allure.addAttachment(
            'Screenshot antes del login',
            Buffer.from(screenshotBefore,'base64'),
            'image/png'
        );

        const sendBtn = await $('#exampleModal .btn-primary');
        //await sendBtn.waitForClickable({ timeout: 5000 });
        await sendBtn.click();

         // Esperar alerta correctamente
        let alertText = '';

        try {
            await browser.waitUntil(async () => {
                try {
                    alertText = await browser.getAlertText();
                    return alertText.includes('Thanks');
                } catch {
                    return false;
                }
            }, {
                timeout: 12000,
                interval: 300
            });

            console.log('ALERTA detectada:', alertText);
            expect(alertText).toContain('Thanks for the message!!');

            // Aceptamos con try-catch porque puede cerrarse sola
            try {
                await browser.acceptAlert();
            } catch (acceptErr) {
                console.log('No se pudo aceptar alerta (posiblemente ya cerrada auto):', acceptErr.message);
            }

        } catch (waitErr) {
            console.log('Fallo esperando alerta de contacto');
            throw waitErr;
        }
        const screenshotAfter =await browser.takeScreenshot();
         allure.addAttachment(
             'Screenshot despues del login',
             Buffer.from(screenshotAfter,'base64'),
             'image/png'
            );*/
        await browser.acceptAlert();

    })

});
