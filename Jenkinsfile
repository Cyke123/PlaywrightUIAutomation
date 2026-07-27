pipeline {
    agent any

    options {
        timestamps()
    }

    environment {
        ENV = 'qa'
        BROWSER = 'chromium'
    }

    tools {
        nodejs 'NodeJS24.14'
        jdk 'Java25'
    }

    stages {
        stage('Checkout') {
            steps {
                echo "🔄 Checking out source code..."
                git branch: 'main', url: 'https://github.com/Cyke123/PlaywrightUIAutomation.git'
            }
        }

        stage('Dependencies') {
            steps {
                echo "🚀 Running Dependencies stage..."
                sh 'npm ci'
            }
        }

        stage('Run Test') {
            steps {
                echo "🚀 Running Run Test stage..."
                sh 'npm run test:all'
            }
            post {
                always {
                    publishHTML([
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: false,    
                    reportDir: 'automation-test-report',
                    reportFiles: 'report.html',
                    reportName: 'Playwright Test Report'
                ])}
            }
        }
    }

    post {
        always {
            echo "🧹 Cleaning up workspace..."
            cleanWs()
        }
        success {
            echo "✅ Pipeline completed successfully!"
        }
        failure {
            echo "❌ Pipeline failed. Please check the logs."
        }
    }
}