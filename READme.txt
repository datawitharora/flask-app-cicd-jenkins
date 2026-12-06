# Flask & Express CI/CD Pipeline on AWS EC2 with Jenkins

## Overview
This project demonstrates the deployment of a Flask backend and an Express frontend on a single Amazon EC2 instance, automated with a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins and GitHub webhooks.

---

## Architecture
* **Cloud Infrastructure:** Single Amazon EC2 instance hosting both applications.
* **Backend Service:** Python Flask application running on port `5000`.
* **Frontend Service:** Node.js Express application running on port `3000`.
* **Process Management:** Managed via a background process manager (`pm2` / `systemd`) to ensure continuous uptime and automatic restarts.
* **CI/CD Automation:** Jenkins pipelines triggered automatically via GitHub webhooks whenever new changes are pushed to the repositories.

---

## Repositories
* **Flask Backend Repository:** `<insert-your-flask-github-repo-url>`
* **Express Frontend Repository:** `<insert-your-express-github-repo-url>`

---

## Deployment Process (EC2 Setup)
1. **Instance Provisioning:** Launched a free-tier AWS EC2 instance and configured inbound security group rules to allow HTTP traffic on ports `3000`, `5000`, and `8080`.
2. **Environment Configuration:** Installed Python, Node.js, Git, and a process manager on the EC2 server.
3. **Application Deployment:** Cloned both the Flask and Express repositories onto the instance, installed their respective dependencies, configured separate ports (`5000` for Flask and `3000` for Express), and started both services in the background.

---

## CI/CD Pipeline Setup (Jenkins)
1. **Jenkins Configuration:** Installed Jenkins and configured required plugins including Git, NodeJS, and Python/Pipeline integrations.
2. **Pipeline Creation:** Created two independent Jenkins pipelines—one for the Flask backend and one for the Express frontend—each defined by a `Jenkinsfile` that pulls the latest code, installs dependencies, and restarts the running service.
3. **Webhook Integration:** Configured GitHub webhooks on both repositories to notify Jenkins on every push event, enabling hands-free automated deployments.

---

## Live Endpoints
* **Express Frontend:** `http://<EC2-PUBLIC-IP>:3000`
* **Flask Backend:** `http://<EC2-PUBLIC-IP>:5000`