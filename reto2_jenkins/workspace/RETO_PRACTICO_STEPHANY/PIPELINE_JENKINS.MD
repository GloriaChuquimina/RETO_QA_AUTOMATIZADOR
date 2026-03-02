pipeline {
    agent { label 'LOCAL' }

    stages {

        stage('WEB DRIVER IO') {
            steps {
                echo '=========================================='
                echo 'EJECUTANDO PRUEBAS UI (WebdriverIO)'
                echo '=========================================='
                catchError(buildResult: 'SUCCESS', stageResult: 'FAILURE') {
                    dir('WebDriverIO') {
                        bat '''
                        echo =============================
                        echo UI TEST INICIADO
                        echo =============================
                        npx wdio run wdio.conf.js --spec test/specs/ui/*.js
                        '''
                    }
                }
            }
        }
		stage('Generate Versioned Allure Report WebdriverIO') {
            steps {
                dir('WebDriverIO'){
					bat '''
					allure generate allure-results --clean
					'''
				}
            }
        }
		
		stage('Publish Allure Report WebdriverIO') {
            steps {
                publishHTML([
					allowMissing:false,
					alwaysLinkToLastBuild:true,
					keepAll:true,
					reportDir: "WebDriverIO/allure-report",
					reportFiles:'index.html',
					reportName: "Allure Report - Build ${env.BUILD_NUMBER}"
				])
            }
        }
        // =========================
        // PLAYWRIGHT PYTHON
        // =========================
        stage('Playwright-Python Tests') {
            steps {
                echo '=========================================='
                echo 'EJECUTANDO PRUEBAS Playwright Python'
                echo '=========================================='
                catchError(buildResult: 'SUCCESS', stageResult: 'FAILURE') {
                    dir('Playwright-python') {
                        bat '''
                        IF EXIST venv (
                            rmdir /s /q venv
                        )

                        python -m venv venv
                        call venv\\Scripts\\activate

                        python -m pip install --upgrade pip
                        pip install -r requirements.txt

                        playwright install

                        IF EXIST allure-results (
                            rmdir /s /q allure-results
                        )

                        pytest --alluredir=allure-results
                        '''
                    }
                }
            }
        }

        stage('Generate Allure Report Playwright') {
            steps {
                dir('Playwright-python'){
                    bat 'allure generate allure-results --clean -o allure-report'
                }
            }
        }

        stage('Publish Allure Report Playwright') {
            steps {
                publishHTML([
                    allowMissing:false,
                    alwaysLinkToLastBuild:true,
                    keepAll:true,
                    reportDir: "Playwright-python/allure-report",
                    reportFiles:'index.html',
                    reportName: "Allure Report Playwright - Build ${env.BUILD_NUMBER}"
                ])
            }
        }
    }
	
    post {
        always {
            echo '=========================================='
            echo 'PIPELINE FINALIZADO'
            echo '=========================================='
        }
        failure {
            echo 'ALGUNOS STAGES FALLARON (REVISAR LOGS)'
        }
        success {
            echo 'PIPELINE EJECUTADO CORRECTAMENTE'
        }
    }
}