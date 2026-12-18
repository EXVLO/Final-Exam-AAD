pipeline {
  agent any

  stages {
    stage('Install and Test') {
      steps {
        sh 'npm install'
        sh 'node --test'
      }
    }
  }
}
