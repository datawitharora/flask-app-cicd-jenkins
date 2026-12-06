module.exports = {
  apps: [
    {
      name: "flask-backend",
      cwd: "/home/ubuntu/flask-app-cicd-jenkins/backend",
      script: "/home/ubuntu/flask-app-cicd-jenkins/backend/venv/bin/python",
      args: "app.py",
      env: {
        FLASK_ENV: "production"
      }
    },
    {
      name: "express-frontend",
      cwd: "/home/ubuntu/flask-app-cicd-jenkins/frontend",
      script: "server.js",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};