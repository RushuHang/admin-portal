pipeline {
    agent any
    environment {
        REGISTRY_URL = "10.0.50.22:8085"
        REPO_PATH    = "smartpay-docker-registry/admin-portal-client"
        IMAGE_NAME   = "${REGISTRY_URL}/${REPO_PATH}"
        IMAGE_TAG    = "${BUILD_NUMBER}"
        DEPLOY_USER  = "deployment"
        DEPLOY_HOST  = "10.0.50.25"
        CONTAINER_PORT = "80"
        NODE_PORT="3002"
        CONTAINER_NAME = "admin-portal-client"
        VITE_API_URL="http://10.0.50.25:8002/api/v1/smartpay"
        VITE_API_URL_AUTH="http://10.0.50.25:8002/api/v1"
        VITE_API_USER="admin"
        VITE_API_PASS="admin123"
        VITE_SESSION_API_URL="http://10.0.22.5:8090/api/v1"
    }
    stages {
        stage('Build Docker Image') {
            steps {
                sh """
                docker build -t ${IMAGE_NAME}:${IMAGE_TAG} \
                --build-arg VITE_API_URL=${VITE_API_URL} \
                --build-arg VITE_API_USER=${VITE_API_USER} \
                --build-arg VITE_API_URL_AUTH=${VITE_API_URL_AUTH} \
                --build-arg VITE_SESSION_API_URL=${VITE_SESSION_API_URL} \
                --build-arg VITE_API_PASS=${VITE_API_PASS} .
                """
            }
        }
        stage('Push to Nexus Registry') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'jenkins_nexus_credential', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh """
                    echo $PASS | docker login ${REGISTRY_URL} -u $USER --password-stdin
                    docker push ${IMAGE_NAME}:${IMAGE_TAG}
                    docker logout ${REGISTRY_URL}
                    docker rmi ${IMAGE_NAME}:${IMAGE_TAG} || true
                    """
                }
            }
        }
        stage('Deploy to Application Server') {
            steps {
                sshagent(['gitlab_jenkins_key']) {
                        sh """
                       
                        ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} '
                            docker pull ${IMAGE_NAME}:${IMAGE_TAG} &&
                            docker stop ${CONTAINER_NAME} || true &&
                            docker rm ${CONTAINER_NAME} || true  &&
                            docker run -d \
                              --name ${CONTAINER_NAME} \
                              -p ${NODE_PORT}:${CONTAINER_PORT} \
                              ${IMAGE_NAME}:${IMAGE_TAG}
                        '
                        """
                }
            }
        }
    }
    post {
        always {
            cleanWs()
        }
    }
}