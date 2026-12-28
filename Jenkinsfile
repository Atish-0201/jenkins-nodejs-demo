pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

    }

    post {
        success {
            echo 'Node.js Pipeline Completed Successfully!'
        }

        failure {
            echo 'Node.js Pipeline Failed!'
        }
    }
}
