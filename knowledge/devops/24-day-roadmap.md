# DevOps, Docker, Kubernetes & Cloud Deployment
## Staff Engineer / Senior Software Engineer / Lead Engineer Interview Preparation

**Duration:** 24 days  
**Daily commitment:** 1.5–2 hours  
**Primary stack:** React + Node.js + MongoDB  
**Infrastructure:** Linux, Docker, Docker Compose, GitHub Actions, Kubernetes, AWS  
**Learning approach:** Understand → Implement → Break → Debug → Explain → Revise

---

# 1. Purpose and Learning Objectives

I am an experienced frontend and full-stack engineer working primarily with React, JavaScript, TypeScript and Node.js.

My goal is to prepare for:

- Senior Software Engineer
- Senior Full Stack Engineer
- Lead Engineer
- Staff Engineer

I want to understand how applications move from development to production, how infrastructure works, how deployments are automated, how applications scale, and how production issues are diagnosed.

I do NOT want to become a dedicated DevOps engineer.

I want to become an engineer who can independently understand and participate in the complete software delivery lifecycle.

## What I should be able to do after completing this roadmap

1. Explain how frontend and backend applications are deployed.
2. Understand Linux, networking, HTTP, DNS, ports and reverse proxies.
3. Containerize React and Node.js applications using Docker.
4. Understand Docker networking, volumes, layers and multi-stage builds.
5. Run multi-container applications using Docker Compose.
6. Build CI/CD pipelines using GitHub Actions.
7. Push Docker images to container registries.
8. Understand Kubernetes architecture and deploy applications.
9. Configure Kubernetes Services, Ingress, Secrets and ConfigMaps.
10. Scale applications and perform rolling updates and rollbacks.
11. Understand AWS infrastructure and cloud deployment.
12. Understand production monitoring, logging and observability.
13. Understand Infrastructure as Code and Terraform.
14. Troubleshoot common production deployment failures.
15. Design and explain a complete production deployment architecture.

Most importantly, I should be able to explain WHY each technology exists, WHEN to use it, WHAT alternatives exist and WHAT trade-offs are involved.

---

# 2. Learning Methodology

Do not treat this as a checklist-based course.

Completing a tutorial does not mean understanding a technology.

Follow this learning cycle for every topic.

## The learning cycle

### Step 1: Understand

- What problem does this technology solve?
- Why was it introduced?
- What happens without it?
- What are the alternatives?

### Step 2: Visualize

- Understand the architecture.
- Draw the flow.
- Identify the components.
- Understand how components communicate.

### Step 3: Implement

- Write configurations manually.
- Execute commands yourself.
- Avoid blindly copying code.
- Use Copilot only as a learning assistant.

### Step 4: Break things

Intentionally introduce failures.

Examples:

- Change the application port.
- Break Docker networking.
- Use an incorrect Docker image.
- Remove an environment variable.
- Break a Kubernetes Service selector.
- Configure an incorrect health check.

### Step 5: Debug

Use logs, metrics, events and diagnostic commands.

Understand why something failed instead of simply applying a fix.

### Step 6: Explain

Explain the concept without looking at notes.

Connect it to a real production application.

### Step 7: Interview preparation

Answer interview questions related to the topic.

---

# 3. Project: React + Node.js + MongoDB Deployment

We will build ONE application and progressively introduce infrastructure and deployment concepts.

We will not waste time building multiple projects.

## Application requirements

A simple Todo application.

### Frontend

- React + Vite
- Create a todo
- Display todos
- Update todo status
- Delete todo
- Communicate with backend APIs

### Backend

- Node.js
- Express
- MongoDB
- REST APIs
- Health-check endpoint
- Environment-based configuration
- Graceful shutdown
- Basic error handling
- Logging

### Database

- MongoDB
- Persistent storage
- Database connection management

## Final project structure

```text
todo-devops/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .dockerignore
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── test/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── k8s/
│   ├── namespace.yaml
│   ├── backend.yaml
│   ├── frontend.yaml
│   ├── mongo.yaml
│   ├── config.yaml
│   ├── ingress.yaml
│   ├── hpa.yaml
│   └── pvc.yaml
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
│
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
└── DEVOPS_NOTES.md
```

The project will evolve throughout the roadmap.

---

# 4. The Complete Deployment Architecture

Before implementation, understand the bigger picture.

## Architecture A: Traditional deployment

```text
                 Browser
                    |
                    v
               DNS / HTTPS
                    |
                    v
                  Nginx
                    |
          +---------+---------+
          |                   |
          v                   v
     React Build          Node.js API
     Static Files             |
                              v
                           MongoDB
```

Understand:

- What happens after `npm run build`?
- How does Nginx serve React files?
- How does Nginx forward API requests?
- How does Node communicate with MongoDB?
- What is a reverse proxy?
- How do DNS and HTTPS work?

## Architecture B: Modern cloud deployment

```text
                   Browser
                      |
                      v
                  Route 53
                      |
                      v
                  CloudFront
                      |
               +------+------+
               |             |
               v             v
              S3            ALB
           React Build       |
                             v
                         ECS Fargate
                         Node.js API
                             |
                             v
                       MongoDB Atlas
```

Understand:

- Why React can be hosted on S3.
- What CloudFront does.
- Why a backend needs an application runtime.
- What an ALB does.
- What ECS Fargate provides.
- Why managed databases are preferred in many production architectures.

## Architecture C: Kubernetes deployment

```text
                    Browser
                       |
                       v
                 DNS / HTTPS
                       |
                       v
                 Load Balancer
                       |
                       v
                    Ingress
                       |
              +--------+--------+
              |                 |
              v                 v
         Frontend Service   Backend Service
              |                 |
              v                 v
         Frontend Pods      Backend Pods
         Nginx + React      Node.js API
                                |
                                v
                         Managed Database
```

Understand:

- Why Kubernetes is used.
- What a Pod represents.
- Why Deployments manage Pods.
- How Services provide stable networking.
- How Ingress exposes applications.
- How scaling and rolling updates work.

Be able to draw all three architectures without referring to notes.

---

# WEEK 1: Linux, Networking and Docker Foundations

# Day 1: Linux and Operating System Fundamentals

## Goal

Understand the environment where applications execute.

## Learn

### Linux fundamentals

- What is Linux?
- Linux distributions.
- Kernel vs operating system.
- Shell and terminal.
- Filesystem hierarchy.
- Processes and threads.
- Users and groups.
- File permissions.
- Environment variables.

### Important commands

```bash
pwd
ls -la
cd
mkdir
touch
cat
less
grep
find
chmod
chown
whoami
ps
top
kill
df -h
free -m
```

### Process management

Understand:

- What is a process?
- What is PID?
- How do you identify a running Node process?
- How do you terminate a process?
- What happens when a process crashes?

Practice:

```bash
node server.js

ps aux | grep node

kill <PID>

```

### Environment variables

```bash
export PORT=3000

echo $PORT

printenv

```

Run Node using an environment variable:

```bash
PORT=4000 node server.js
```

Understand the difference between:

- Shell variables.
- Environment variables.
- `.env` files.
- Runtime configuration.

## Interview questions

1. What happens when you execute a command in Linux?
2. What is a process?
3. What is PID 1?
4. What is the difference between a process and a thread?
5. How do you identify which process is using port 3000?
6. What is the difference between `chmod` and `chown`?
7. What is an environment variable?

## Practical verification

I should be able to find and terminate a Node.js process and explain what happened.

---

# Day 2: Networking, HTTP, DNS and Nginx

## Goal

Understand how frontend, backend, servers and infrastructure communicate.

## Learn networking fundamentals

- IP address.
- Public IP vs private IP.
- IPv4 and IPv6.
- TCP vs UDP.
- Ports.
- DNS.
- HTTP and HTTPS.
- TLS/SSL.
- Firewall.
- NAT.
- Load balancer.
- Reverse proxy.
- Forward proxy.

## Important commands

```bash
curl -i http://localhost:3000

curl -v https://example.com

nslookup google.com

ping google.com

lsof -i :3000

netstat -tuln

ss -tuln
```

## Understand HTTP status codes

| Status | Meaning |
|---|---|
| 200 | Successful |
| 201 | Resource created |
| 301 | Permanent redirect |
| 302 | Temporary redirect |
| 400 | Bad request |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Not found |
| 500 | Internal server error |
| 502 | Bad gateway |
| 503 | Service unavailable |
| 504 | Gateway timeout |

## Understand reverse proxy

A reverse proxy sits between clients and backend services.

Example:

```text
Browser
   |
   v
Nginx :80
   |
   +------ /       -> React static files
   |
   +------ /api/*  -> Node.js :3000
```

Learn:

- Why use Nginx?
- Reverse proxy vs load balancer.
- How proxying works.
- What happens when backend is unavailable?
- What causes 502 and 504?
- What is CORS?
- How can a reverse proxy help avoid cross-origin browser requests?

## Practice

Install Nginx locally.

Create a simple configuration:

```nginx
server {
    listen 80;

    location / {
        root /usr/share/nginx/html;
        index index.html;
    }

    location /api/ {
        proxy_pass http://localhost:3000;
    }
}
```

Understand every line.

## Interview questions

1. Explain DNS resolution.
2. What happens when you enter a URL in a browser?
3. TCP vs UDP?
4. What is a reverse proxy?
5. What is a load balancer?
6. What is the difference between 502 and 504?
7. How does HTTPS work?
8. What is CORS and how does a reverse proxy help?

---

# Day 3: Frontend and Backend Deployment Architecture

## Goal

Understand the deployment lifecycle before introducing Docker.

## Frontend deployment

Understand what happens during:

```bash
npm install

npm run build
```

Learn:

- Development server vs production server.
- Vite build process.
- Static assets.
- JavaScript bundling.
- Code splitting.
- Asset optimization.
- Environment-specific configuration.
- CDN caching.
- Cache invalidation.
- SPA routing and fallback.

Understand why a React production build can be hosted using:

- Nginx.
- AWS S3.
- CloudFront.
- Static hosting platforms.

## Backend deployment

Understand:

- Node.js runtime.
- Process management.
- Application startup.
- Port binding.
- Environment variables.
- Database connectivity.
- Graceful shutdown.
- Health endpoints.
- Logging.

## Deployment exercise

Draw and explain:

```text
Developer
    |
    v
GitHub
    |
    v
Build React application
    |
    v
Generate dist/
    |
    v
Upload to Nginx / S3
```

For backend:

```text
Developer
    |
    v
GitHub
    |
    v
Install dependencies
    |
    v
Build / validate
    |
    v
Deploy Node.js application
    |
    v
Start application process
    |
    v
Connect to database
```

## Interview questions

1. What happens during `npm run build`?
2. Why don't we use the Vite development server in production?
3. Why does React need a static file server?
4. How does a Node.js application start in production?
5. How do you configure different environments?
6. How would you deploy React and Node separately?

---

# Day 4: Docker Fundamentals

## Goal

Understand containerization and run applications inside containers.

## Learn

- What is Docker?
- Why was Docker introduced?
- What is containerization?
- What is an image?
- What is a container?
- Container vs virtual machine.
- Docker Engine.
- Docker daemon.
- Docker CLI.
- Docker Hub.
- Container lifecycle.
- Image layers.

## Architecture

```text
Developer
    |
    v
Docker CLI
    |
    v
Docker Engine
    |
    v
Container Runtime
    |
    v
Running Container
```

Understand the relationship between images, containers and the underlying host operating system.

## Practice

```bash
docker run --rm hello-world

docker run -d --name web -p 8081:80 nginx:1.27

docker ps

docker ps -a

docker images

docker logs web

docker exec -it web sh

docker stop web

docker rm web
```

Understand port mapping:

```bash
docker run -p 8081:80 nginx
```

Meaning:

- Host port: 8081
- Container port: 80

## Experiments

1. Run two containers using the same host port.
2. Observe the failure.
3. Run a container in foreground mode.
4. Run another in detached mode.
5. Stop and remove a container.
6. Inspect the Docker image.

## Interview questions

1. Why do we need Docker?
2. Container vs VM?
3. Image vs container?
4. What are Docker layers?
5. What happens when a container stops?
6. What is port mapping?
7. What is the difference between `docker stop` and `docker rm`?

---

# Day 5: Dockerfile and Node.js Containerization

## Goal

Create an optimized Docker image for the Node.js backend.

## Learn Dockerfile instructions

- FROM
- WORKDIR
- COPY
- ADD
- RUN
- CMD
- ENTRYPOINT
- EXPOSE
- USER
- ENV
- ARG

Understand:

- Layer caching.
- `.dockerignore`.
- Build context.
- Image size.
- Non-root users.
- Signal handling.
- PID 1.
- Graceful shutdown.

## Practice

Create:

`backend/Dockerfile`

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

USER node

EXPOSE 3000

CMD ["node", "server.js"]
```

Create `.dockerignore`:

```text
node_modules
.env
.git
npm-debug.log
coverage
```

Build:

```bash
docker build -t todo-backend:1.0 ./backend
```

Run:

```bash
docker run --rm \
  -p 3000:3000 \
  -e MONGO_URL=mongodb://host.docker.internal:27017/todos \
  todo-backend:1.0
```

Note: `host.docker.internal` depends on the host platform. On Linux, configure the host gateway explicitly when necessary.

## Important production concepts

Understand:

- Why use `npm ci`?
- Why copy package manifests before source code?
- Why use non-root users?
- Why should secrets never be copied into an image?
- Why should application processes handle SIGTERM gracefully?
- What happens when a container receives SIGTERM?
- What happens when the process exits?

Node.js has default SIGTERM behavior. A custom handler is needed to perform graceful application shutdown, such as closing HTTP connections and database resources.

## Experiments

1. Change source code and rebuild.
2. Observe Docker layer caching.
3. Change dependencies and rebuild.
4. Compare image sizes.
5. Inspect image history.
6. Verify the container user.

Commands:

```bash
docker history todo-backend:1.0

docker image inspect todo-backend:1.0

docker exec <container> whoami
```

## Interview questions

1. Explain a Dockerfile.
2. What is Docker layer caching?
3. Why use multi-stage builds?
4. CMD vs ENTRYPOINT?
5. ARG vs ENV?
6. Why use non-root containers?
7. How do you reduce Docker image size?
8. How do you gracefully shut down a Node application?

---

# Day 6: React Dockerization and Multi-Stage Builds

## Goal

Create a production-ready React image using Nginx.

## Learn

- Multi-stage builds.
- Build stage vs runtime stage.
- Static file serving.
- Nginx configuration.
- SPA fallback.
- Reverse proxy.
- Runtime vs build-time environment variables.

## Practice

`frontend/Dockerfile`

```dockerfile
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
```

Create `frontend/nginx.conf`:

```nginx
server {
    listen 80;

    root /usr/share/nginx/html;

    index index.html;

    location /api/ {
        proxy_pass http://backend:3000;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Understand:

- Why use a multi-stage build?
- Why does the final image not need Node.js?
- What is the purpose of `try_files`?
- What is the difference between `proxy_pass` with and without a trailing slash?
- Why does `backend` need to resolve through Docker networking?
- Why might environment variables not be available in a prebuilt React bundle?

Important: build-time frontend variables are generally embedded into static assets. They must never contain secrets.

## Practice

```bash
docker build -t todo-frontend:1.0 ./frontend

docker run --rm -p 8080:80 todo-frontend:1.0
```

Initially, the backend upstream may fail because the backend service is not yet running. Fix it after learning Docker networking.

## Interview questions

1. Explain multi-stage builds.
2. Why use Nginx to serve React?
3. How does SPA fallback work?
4. How does Nginx forward requests to Node?
5. Why can't one container's localhost access another container?
6. What are build-time and runtime configurations?

---

# Day 7: Docker Networking and Volumes

## Goal

Understand how containers communicate and how data persists.

## Learn

- Bridge networking.
- User-defined bridge networks.
- Container DNS.
- Port publishing.
- Host networking.
- Volumes.
- Bind mounts.
- Container filesystem.
- Persistent storage.

## Practice

Create a network:

```bash
docker network create todo-net
```

Create a volume:

```bash
docker volume create mongo-data
```

Run MongoDB:

```bash
docker run -d \
  --name mongo \
  --network todo-net \
  -v mongo-data:/data/db \
  mongo:7
```

Run backend:

```bash
docker run -d \
  --name backend \
  --network todo-net \
  -e MONGO_URL=mongodb://mongo:27017/todos \
  todo-backend:1.0
```

Run frontend:

```bash
docker run -d \
  --name frontend \
  --network todo-net \
  -p 8080:80 \
  todo-frontend:1.0
```

## Experiments

1. Access the application.
2. Inspect the Docker network.
3. Verify backend-to-Mongo connectivity.
4. Remove the Mongo container.
5. Recreate it using the same volume.
6. Verify that data still exists.
7. Repeat without a volume and observe the difference.

## Interview questions

1. What is Docker networking?
2. How do containers communicate?
3. Why does localhost behave differently inside a container?
4. Bridge vs host networking?
5. Volume vs bind mount?
6. What happens to container data after deletion?
7. How does Docker provide service discovery?

---

# WEEK 2: Docker Compose, CI/CD and Release Engineering

# Day 8: Docker Compose

## Goal

Run the complete application with one command.

## Learn

- Why Docker Compose?
- Services.
- Networks.
- Volumes.
- Dependencies.
- Health checks.
- Service discovery.
- Startup ordering.
- Restart policies.

## Practice

Create `docker-compose.yml`:

```yaml
services:
  mongo:
    image: mongo:7
    volumes:
      - mongo-data:/data/db
    healthcheck:
      test:
        - CMD
        - mongosh
        - --quiet
        - --eval
        - db.adminCommand('ping')
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build: ./backend
    environment:
      MONGO_URL: mongodb://mongo:27017/todos
      PORT: 3000
    depends_on:
      mongo:
        condition: service_healthy
    healthcheck:
      test:
        - CMD
        - node
        - -e
        - "fetch('http://localhost:3000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
      interval: 15s
      timeout: 5s
      retries: 3

  frontend:
    build: ./frontend
    ports:
      - "8080:80"
    depends_on:
      - backend

volumes:
  mongo-data:
```

Practice:

```bash
docker compose up --build -d

docker compose ps

docker compose logs -f backend

docker compose exec backend sh

docker compose down

docker compose down -v
```

Understand:

- Why `depends_on` alone does not guarantee application readiness.
- What health checks do.
- Why the backend still needs retry and recovery logic.
- Why `down -v` deletes persistent data.

## Interview questions

1. What is Docker Compose?
2. Compose vs Docker?
3. What is a health check?
4. Does `depends_on` guarantee application readiness?
5. How do services communicate?
6. How do you persist data in Compose?

---

# Day 9: Environment Configuration and Container Security

## Goal

Understand how configuration and secrets are managed.

## Learn

- Environment variables.
- `.env` files.
- `env_file`.
- Build arguments.
- Runtime environment variables.
- Docker secrets.
- Kubernetes secrets.
- Least privilege.
- Image vulnerabilities.
- Dependency vulnerabilities.

## Practice

Create `.env.example`:

```env
PORT=3000
MONGO_URL=mongodb://mongo:27017/todos
NODE_ENV=production
```

Create a local `.env` and add it to `.gitignore`.

Understand the difference:

| Concept | Purpose |
|---|---|
| ARG | Build-time configuration |
| ENV | Environment variable in image/container |
| env_file | Supply runtime variables using a file |
| Secret manager | Securely store sensitive values |

Never place actual production credentials in Git, Dockerfiles or frontend build variables.

## Interview questions

1. ARG vs ENV?
2. How do you manage environment-specific configuration?
3. Why should secrets not be included in Docker images?
4. What is least privilege?
5. How would you manage secrets in production?
6. What is the difference between a secret and a ConfigMap?

---

# Day 10: Container Registry and Image Management

## Goal

Publish Docker images and understand how deployment systems retrieve them.

## Learn

- Docker registry.
- Repository.
- Image tag.
- Image digest.
- Immutable artifacts.
- GHCR.
- Docker Hub.
- AWS ECR.
- Authentication.
- Image pull permissions.

## Practice

Authenticate:

```bash
echo "$GHCR_TOKEN" | docker login ghcr.io \
  -u YOUR_GITHUB_USERNAME \
  --password-stdin
```

Tag:

```bash
docker tag todo-backend:1.0 \
  ghcr.io/yourname/todo-backend:1.0
```

Push:

```bash
docker push ghcr.io/yourname/todo-backend:1.0
```

Pull:

```bash
docker pull ghcr.io/yourname/todo-backend:1.0
```

Understand why using a Git commit SHA as an image tag is useful.

Also understand image digests and how digest pinning provides stronger artifact identity.

## Interview questions

1. What is a container registry?
2. Tag vs digest?
3. Why avoid relying on `latest` in production?
4. What happens when Kubernetes pulls an image?
5. How do you manage private registry credentials?
6. What is ECR?

---

# Day 11: GitHub Actions and Continuous Integration

## Goal

Automate testing and validation whenever code changes.

## Learn

- CI vs CD.
- Workflow.
- Event.
- Job.
- Step.
- Runner.
- Actions.
- Secrets.
- Permissions.
- Artifact.
- Dependency caching.
- Parallel jobs.

## Understand the pipeline

```text
Developer Push
      |
      v
GitHub Actions
      |
      +------ Backend Tests
      |
      +------ Frontend Build
      |
      v
Validation Result
      |
      v
Pull Request Checks
```

## Practice

Create:

`.github/workflows/ci.yml`

```yaml
name: CI

on:
  push:
    branches: [main]

  pull_request:

permissions:
  contents: read

jobs:
  backend:
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: backend

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: backend/package-lock.json

      - run: npm ci

      - run: npm test

  frontend:
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: frontend

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: frontend/package-lock.json

      - run: npm ci

      - run: npm run build
```

Use a real backend health-check test.

## Experiments

1. Push a branch.
2. Create a Pull Request.
3. Observe GitHub Actions.
4. Break a test deliberately.
5. Read the logs.
6. Fix the test.
7. Verify successful execution.

For production pipelines, understand dependency pinning and permissions for third-party Actions.

## Interview questions

1. What is CI?
2. What is a GitHub Actions runner?
3. What is a workflow?
4. How do jobs run in parallel?
5. How do you cache dependencies?
6. How do you prevent merging code when tests fail?

---

# Day 12: Continuous Delivery and Automated Docker Builds

## Goal

Automatically build and publish Docker images after successful validation.

## Learn

- CI vs CD.
- Build and release pipelines.
- GitHub Actions permissions.
- Job dependencies.
- Docker Buildx.
- Image tagging.
- Registry authentication.
- Build cache.

## Practice

Extend the pipeline with a Docker build-and-push job.

Conceptual workflow:

```text
Pull Request
     |
     v
Test Backend
     |
     v
Build Frontend
     |
     v
Merge to Main
     |
     v
Build Docker Images
     |
     v
Push to GHCR
```

Use:

- `docker/setup-buildx-action`
- `docker/login-action`
- `docker/build-push-action`

Use `GITHUB_TOKEN` with only the required package permissions.

Publish images using the commit SHA.

## Understand

- Why should images be built after successful validation?
- Why use immutable image tags?
- What is Docker Buildx?
- What is build caching?
- Why separate CI and CD?
- How do you prevent unauthorized deployments?

## Interview questions

1. Explain your CI/CD pipeline.
2. What is the difference between continuous delivery and continuous deployment?
3. How do you publish Docker images automatically?
4. Why use GitHub Actions secrets?
5. What is a matrix build?
6. How do you deploy only after tests succeed?

---

# WEEK 3: Kubernetes and Production Operations

# Day 13: Kubernetes Architecture

## Goal

Understand why Kubernetes exists and how it manages containers.

## Learn

- Container orchestration.
- Kubernetes architecture.
- Control plane.
- Worker nodes.
- API Server.
- etcd.
- Scheduler.
- Controller Manager.
- kubelet.
- kube-proxy.
- Container runtime.
- Desired state.
- Reconciliation loop.

## Architecture

```text
                  Control Plane
                       |
          +------------+------------+
          |            |            |
          v            v            v
       API Server   Scheduler     etcd
          |
          v
   Controller Manager

                       |
                       v

                  Worker Node
                       |
                 +-----+-----+
                 |           |
                 v           v
              kubelet    kube-proxy
                 |
                 v
               Pods
                 |
                 v
             Containers
```

Understand what happens when you execute:

```bash
kubectl apply -f deployment.yaml
```

## Setup

Install:

- kubectl
- Minikube or kind

Start:

```bash
minikube start

kubectl cluster-info

kubectl get nodes

kubectl get pods -A
```

## Interview questions

1. Why do we need Kubernetes?
2. Docker vs Kubernetes?
3. What is the control plane?
4. What does the scheduler do?
5. What is etcd?
6. What is desired state?
7. What happens when a Pod crashes?

---

# Day 14: Pods, Deployments and ReplicaSets

## Goal

Deploy and manage the backend application.

## Learn

- Pod.
- Deployment.
- ReplicaSet.
- Labels.
- Selectors.
- Replicas.
- Self-healing.
- Rolling updates.

## Practice

Create a backend Deployment:

```yaml
apiVersion: apps/v1
kind: Deployment

metadata:
  name: backend

spec:
  replicas: 2

  selector:
    matchLabels:
      app: backend

  template:
    metadata:
      labels:
        app: backend

    spec:
      containers:
        - name: backend

          image: todo-backend:1.0

          ports:
            - containerPort: 3000
```

Apply:

```bash
kubectl apply -f backend.yaml

kubectl get pods

kubectl get deployments

kubectl get replicasets
```

Experiments:

1. Scale to four replicas.
2. Delete one Pod.
3. Watch Kubernetes create a replacement.
4. Inspect Pod events.
5. Introduce an incorrect image tag.
6. Understand ImagePullBackOff.

## Interview questions

1. Pod vs Deployment vs ReplicaSet?
2. Why use Deployments instead of bare Pods?
3. How does self-healing work?
4. What are labels and selectors?
5. What is ImagePullBackOff?
6. How do you scale a Deployment?

---

# Day 15: Kubernetes Services and Networking

## Goal

Understand networking between Pods and external clients.

## Learn

- ClusterIP.
- NodePort.
- LoadBalancer.
- Service discovery.
- Kubernetes DNS.
- Endpoints and EndpointSlices.
- Pod networking.
- Service selectors.

## Practice

Create backend Service:

```yaml
apiVersion: v1
kind: Service

metadata:
  name: backend

spec:
  type: ClusterIP

  selector:
    app: backend

  ports:
    - port: 3000
      targetPort: 3000
```

Understand:

```text
Frontend Pod
     |
     v
Backend Service
     |
     v
Backend Pods
```

Practice:

```bash
kubectl get services

kubectl get endpointslices

kubectl describe service backend

kubectl port-forward svc/backend 3000:3000
```

## Break it

Change the Service selector to an incorrect label.

Observe the empty endpoints.

Fix it.

## Interview questions

1. What is a Kubernetes Service?
2. ClusterIP vs NodePort vs LoadBalancer?
3. How do Pods communicate?
4. How does Kubernetes DNS work?
5. What are endpoints?
6. What happens when Service selectors do not match Pod labels?

---

# Day 16: ConfigMaps, Secrets and Application Configuration

## Goal

Understand configuration management in Kubernetes.

## Learn

- ConfigMap.
- Secret.
- Environment variables.
- Mounted configuration.
- Secret encoding.
- Encryption at rest.
- RBAC.
- External secret managers.
- Secret rotation.

## Practice

Create a ConfigMap:

```yaml
apiVersion: v1
kind: ConfigMap

metadata:
  name: backend-config

data:
  PORT: "3000"
  NODE_ENV: production
```

Create a local learning Secret:

```yaml
apiVersion: v1
kind: Secret

metadata:
  name: backend-secret

type: Opaque

stringData:
  MONGO_URL: mongodb://mongo:27017/todos
```

Do not commit real credentials.

Understand:

- ConfigMap is for non-sensitive configuration.
- Secret is for sensitive configuration.
- Base64 is encoding, not encryption.
- Kubernetes Secret security also depends on encryption at rest, RBAC and cluster configuration.

Production alternatives:

- AWS Secrets Manager.
- External Secrets Operator.
- Cloud-native workload identities.
- Encrypted secret management.

## Interview questions

1. ConfigMap vs Secret?
2. Are Kubernetes Secrets encrypted?
3. How do you inject secrets into a Pod?
4. How do you rotate credentials?
5. How do environment variables differ from mounted configuration?
6. How do you manage production secrets?

---

# Day 17: Ingress, Load Balancing and HTTPS

## Goal

Expose frontend and backend services externally.

## Learn

- Ingress resource.
- Ingress controller.
- Host-based routing.
- Path-based routing.
- TLS.
- Load balancers.
- cert-manager.
- HTTPS termination.

## Understand

```text
                   Browser
                      |
                      v
                 Load Balancer
                      |
                      v
                   Ingress
                      |
             +--------+--------+
             |                 |
             v                 v
       Frontend Service   Backend Service
             |                 |
             v                 v
        Frontend Pods      Backend Pods
```

## Practice

Install an Ingress controller in Minikube.

Create an Ingress rule that routes:

- `/` to frontend.
- `/api` to backend.

Understand:

- Why Ingress needs a controller.
- How path-based routing works.
- Where TLS terminates.
- How HTTPS certificates are managed.

## Interview questions

1. Ingress vs Service?
2. What is an Ingress controller?
3. How does path-based routing work?
4. How do you enable HTTPS?
5. What is TLS termination?
6. How does an external load balancer connect to Kubernetes?

---

# Day 18: Health Checks, Resource Management and Scaling

## Goal

Understand how Kubernetes maintains application availability.

## Learn

- Liveness probe.
- Readiness probe.
- Startup probe.
- CPU requests.
- Memory requests.
- CPU limits.
- Memory limits.
- OOMKilled.
- Horizontal Pod Autoscaler.
- Metrics Server.

## Understand probe differences

| Probe | Purpose |
|---|---|
| Startup | Application has completed startup |
| Liveness | Application should continue running |
| Readiness | Application can receive traffic |

Example:

```yaml
readinessProbe:
  httpGet:
    path: /api/health
    port: 3000

  periodSeconds: 5

livenessProbe:
  httpGet:
    path: /api/health
    port: 3000

  periodSeconds: 10

resources:
  requests:
    cpu: 100m
    memory: 128Mi

  limits:
    cpu: 500m
    memory: 256Mi
```

Important: use separate health endpoints where appropriate. A readiness check can include dependency availability, while a liveness check should avoid restarting a healthy application merely because a downstream dependency is temporarily unavailable.

## Practice

1. Configure readiness and liveness.
2. Break the readiness path.
3. Observe Pod readiness.
4. Introduce a memory limit.
5. Understand OOMKilled.
6. Configure an HPA.
7. Generate load.
8. Observe scaling.

## Interview questions

1. Readiness vs liveness?
2. What is a startup probe?
3. What are CPU requests and limits?
4. What happens when memory exceeds the limit?
5. What is HPA?
6. How does Kubernetes decide to scale?
7. Why are resource requests important?

---

# Day 19: Persistent Storage and Stateful Applications

## Goal

Understand database deployment and persistence.

## Learn

- PersistentVolume.
- PersistentVolumeClaim.
- StorageClass.
- StatefulSet.
- Persistent storage.
- Stateful applications.
- Managed databases.
- Database backup.
- Database recovery.

## Practice

Create a PVC and attach it to MongoDB.

Understand:

```text
MongoDB Pod
     |
     v
PersistentVolumeClaim
     |
     v
PersistentVolume
     |
     v
Persistent Storage
```

Experiment:

1. Add records.
2. Delete the MongoDB Pod.
3. Wait for the replacement.
4. Verify that data persists.

Understand why a database is not the same as a stateless Node.js API.

## Production discussion

Why do many teams prefer MongoDB Atlas, Amazon RDS or other managed databases rather than managing databases directly inside Kubernetes?

Discuss:

- Backups.
- Replication.
- Failover.
- Storage.
- Monitoring.
- Maintenance.
- Disaster recovery.

## Interview questions

1. PV vs PVC?
2. Deployment vs StatefulSet?
3. Why are databases stateful?
4. What is a StorageClass?
5. Why use managed databases?
6. How do you design database backup and recovery?

---

# Day 20: Namespaces, Helm and Kustomize

## Goal

Understand Kubernetes environment management and deployment packaging.

## Learn

- Namespace.
- Context.
- Cluster.
- Helm.
- Helm chart.
- values.yaml.
- Templates.
- Kustomize.
- Environment-specific configuration.

## Practice

Create namespaces:

```bash
kubectl create namespace dev

kubectl create namespace staging

kubectl create namespace prod
```

Understand why environments should be isolated.

Explore Helm:

```bash
helm create todo-chart

helm template todo ./todo-chart

helm install todo ./todo-chart --dry-run
```

Learn:

- What problem does Helm solve?
- Why use values files?
- How can the same application be deployed into multiple environments?
- Helm vs Kustomize?

## Interview questions

1. What is a namespace?
2. What is Helm?
3. What is a Helm chart?
4. Helm vs Kustomize?
5. How do you maintain separate environment configurations?
6. How do you deploy the same application to dev, staging and production?

---

# WEEK 4: Production Engineering, Cloud and Staff-Level Preparation

# Day 21: Production Deployment Strategies and GitOps

## Goal

Understand how mature teams deploy applications safely.

## Learn

### Rolling deployment

Gradually replace existing application instances.

### Blue-green deployment

Maintain two environments:

```text
              Load Balancer
                    |
              Traffic Switch
                /       \
               /         \
              v           v
          Blue V1       Green V2
```

Switch traffic after validating the new environment.

### Canary deployment

Release a new version to a small percentage of users.

```text
              Load Balancer
                    |
            +-------+-------+
            |               |
            v               v
        Stable V1       Canary V2
          90%              10%
```

### Rollback

Return to the previous working application version.

### GitOps

Learn:

- Argo CD.
- Flux.
- Desired state.
- Git as the source of truth.
- Pull-based deployment.
- Drift detection.

Understand the difference between:

- A GitHub Actions pipeline directly deploying to Kubernetes.
- Argo CD continuously reconciling cluster state from Git.

## Important production concept: Database migrations

Understand backward-compatible database changes.

Example:

- Old backend version uses an existing field.
- New backend version requires an additional field.
- Both versions may run during a rolling deployment.

Learn expand-and-contract migrations.

## Interview questions

1. Rolling vs blue-green deployment?
2. What is canary deployment?
3. What is GitOps?
4. How do you roll back a bad deployment?
5. How do you avoid downtime during deployment?
6. How do you handle database schema changes?
7. How do you ensure backward compatibility?

---

# Day 22: AWS Cloud Architecture

## Goal

Understand how applications are deployed in real-world cloud environments.

## Learn AWS fundamentals

### Compute

- EC2.
- ECS.
- Fargate.
- EKS.

### Storage

- S3.
- EBS.
- EFS.

### Networking

- VPC.
- Public subnet.
- Private subnet.
- Route tables.
- Internet Gateway.
- NAT Gateway.
- Security Groups.
- Application Load Balancer.
- Route 53.

### Delivery

- CloudFront.
- ECR.

### Security

- IAM.
- IAM Roles.
- Secrets Manager.
- Systems Manager Parameter Store.
- KMS.

### Monitoring

- CloudWatch.
- CloudWatch Logs.
- CloudWatch Metrics.

## Understand AWS architecture

### React + Node.js using AWS managed services

```text
                    Users
                      |
                      v
                  Route 53
                      |
                      v
                  CloudFront
                      |
             +--------+--------+
             |                 |
             v                 v
            S3                ALB
        React Assets           |
                               v
                          ECS Fargate
                               |
                               v
                       MongoDB Atlas
```

### Kubernetes architecture

```text
                   Route 53
                      |
                      v
                  CloudFront
                      |
                      v
                      ALB
                      |
                      v
                  EKS Cluster
                      |
             +--------+--------+
             |                 |
             v                 v
        Frontend Pods      Backend Pods
                                |
                                v
                          Managed DB
```

## Learn networking deeply

Understand:

- Why VPC?
- Why public and private subnets?
- Why should databases not be publicly accessible?
- How do security groups work?
- How does an ALB reach ECS or EKS?
- How do applications access AWS services securely?

## Learn IAM

Understand:

- Users.
- Groups.
- Roles.
- Policies.
- Least privilege.
- Temporary credentials.
- Workload identity.

## Practice

No need to deploy everything in AWS immediately.

First, draw the architecture and explain each component.

Optional: deploy the static React application to an S3 bucket and CloudFront distribution, using an appropriate secure configuration.

Monitor cloud costs and delete resources after practice.

## Interview questions

1. What is EC2?
2. ECS vs EKS?
3. What is Fargate?
4. S3 vs EBS?
5. What is CloudFront?
6. What is a VPC?
7. Public vs private subnet?
8. What is an ALB?
9. What is IAM?
10. How do you secure AWS credentials?
11. Why host React on S3 and CloudFront?
12. When would you choose ECS over EKS?

---

# Day 23: Observability, Troubleshooting and Infrastructure as Code

## Goal

Understand production operations and systematic troubleshooting.

## Part A: Observability

Learn the three pillars.

### Logs

What happened?

Examples:

- Node.js errors.
- Application startup logs.
- Request failures.
- Database connection errors.

### Metrics

How much or how often?

Examples:

- CPU usage.
- Memory usage.
- Request count.
- Error rate.
- Response time.
- Database connections.

### Traces

Where was time spent?

Understand how a request travels across:

```text
Frontend
   |
   v
API Gateway / Load Balancer
   |
   v
Node.js Service
   |
   v
Database
```

Learn:

- Distributed tracing.
- Correlation IDs.
- OpenTelemetry.
- Prometheus.
- Grafana.
- CloudWatch.

### Golden signals

1. Latency.
2. Traffic.
3. Errors.
4. Saturation.

## Part B: SLI, SLO and SLA

Understand:

- Service Level Indicator.
- Service Level Objective.
- Service Level Agreement.
- Error budget.

Example:

A service may have an SLO of 99.9% successful availability over a defined measurement window.

Understand why reliability is an engineering decision, not just an infrastructure metric.

## Part C: Troubleshooting

Practice deliberately breaking the system.

| Problem | Diagnostic approach |
|---|---|
| Container exits | docker logs, docker inspect |
| Port unavailable | lsof, ss, docker ps |
| Backend cannot connect to Mongo | DNS, network, credentials, logs |
| ImagePullBackOff | kubectl describe pod |
| CrashLoopBackOff | kubectl logs --previous |
| Pending Pod | kubectl describe pod, events |
| Empty Service endpoints | labels, selectors, EndpointSlices |
| Readiness probe failing | describe pod, application health |
| OOMKilled | Pod events, memory usage, limits |
| Ingress 502 | Ingress controller logs, Service endpoints |
| High API latency | application traces, metrics, database performance |

## Essential commands

```bash
docker ps

docker logs <container>

docker inspect <container>

docker stats

kubectl get pods

kubectl describe pod <pod>

kubectl logs <pod>

kubectl logs <pod> --previous

kubectl get events --sort-by=.lastTimestamp

kubectl get services

kubectl get endpointslices

kubectl get ingress

kubectl top pods

kubectl top nodes
```

## Part D: Infrastructure as Code

Learn:

- What is Infrastructure as Code?
- Why is manual infrastructure management problematic?
- Terraform.
- Providers.
- Resources.
- Variables.
- Outputs.
- State.
- Plan.
- Apply.
- Destroy.
- State locking.
- Drift detection.

Understand:

```text
Terraform Configuration
          |
          v
      terraform init
          |
          v
      terraform plan
          |
          v
      terraform apply
          |
          v
     Cloud Resources
```

Understand why Terraform state must be protected and why teams use remote state with locking.

Practice reading a simple Terraform resource.

## Interview questions

1. Logs vs metrics vs traces?
2. What is distributed tracing?
3. What are the golden signals?
4. What is an SLO?
5. How would you troubleshoot high API latency?
6. What is Terraform?
7. What is Terraform state?
8. How do you detect infrastructure drift?
9. How would you investigate CrashLoopBackOff?
10. How would you investigate ImagePullBackOff?

---

# Day 24: Capstone, Architecture Review and Interview Preparation

## Goal

Demonstrate that I understand the complete application delivery lifecycle.

## Part A: Complete project

The project should support:

- React frontend.
- Node backend.
- MongoDB.
- Dockerfiles.
- Multi-stage builds.
- Docker Compose.
- Persistent volumes.
- GitHub Actions.
- Automated tests.
- Docker image publishing.
- Kubernetes Deployments.
- Services.
- ConfigMaps and Secrets.
- Ingress.
- Health checks.
- Resource requests and limits.
- Horizontal scaling.
- Rolling updates.
- Rollback.

## Part B: Final architecture

Draw and explain:

```text
                  Developer
                      |
                      v
                   GitHub
                      |
                      v
                 Pull Request
                      |
                      v
                GitHub Actions
                      |
             +--------+--------+
             |                 |
             v                 v
        Backend Tests     Frontend Build
             |                 |
             +--------+--------+
                      |
                      v
                 Merge to Main
                      |
                      v
                Docker Build
                      |
                      v
                 GHCR / ECR
                      |
                      v
                Deployment
                      |
                      v
               Kubernetes
                      |
              +-------+-------+
              |               |
              v               v
          Frontend          Backend
            Pods              Pods
                              |
                              v
                         Managed DB
```

## Part C: Two-minute interview explanation

Prepare an explanation similar to:

"A developer raises a Pull Request. GitHub Actions runs the backend tests and frontend build validations. Once the changes are merged, the pipeline builds Docker images and publishes them to a container registry using immutable version tags.

The deployment process updates the Kubernetes Deployment to the new image version. Kubernetes creates new Pods and gradually replaces the old ones. Readiness probes ensure that only healthy Pods receive traffic.

Configuration is injected through ConfigMaps and securely managed Secrets. Services provide stable internal networking, while Ingress exposes the application externally.

We monitor logs, metrics and traces to detect issues. If a release causes problems, we can roll back to the previous application version.

For a production deployment, I would also consider infrastructure security, autoscaling, database migration compatibility, backup and recovery, monitoring and deployment approvals."

Be able to explain every statement rather than memorizing this paragraph.

## Part D: Rebuild from scratch

1. Remove local containers.
2. Rebuild Docker images.
3. Restart using Docker Compose.
4. Recreate the Kubernetes environment.
5. Deploy from manifests.
6. Verify frontend and backend connectivity.
7. Break one component and troubleshoot it.

---

# 5. Important Interview Question Bank

This section should be revised independently of the daily practical exercises.

## Docker

1. What problem does Docker solve?
2. Image vs container?
3. Container vs virtual machine?
4. What are Docker layers?
5. How does layer caching work?
6. Why use multi-stage builds?
7. CMD vs ENTRYPOINT?
8. ARG vs ENV?
9. How do Docker containers communicate?
10. How do volumes work?
11. How do you optimize Docker images?
12. How do you secure Docker images?
13. How do you debug a container that exits immediately?
14. What happens when a container receives SIGTERM?

## CI/CD

1. CI vs CD?
2. Continuous delivery vs continuous deployment?
3. What is a GitHub Actions runner?
4. What are workflow jobs and steps?
5. How do you build and publish Docker images?
6. How do you manage secrets in pipelines?
7. What are immutable artifacts?
8. Why use commit SHA tags?
9. How do you prevent bad deployments?
10. What is GitOps?
11. How do you design a deployment pipeline for multiple environments?

## Kubernetes

1. Why Kubernetes?
2. Pod vs Deployment?
3. Deployment vs StatefulSet?
4. What is a ReplicaSet?
5. What is a Service?
6. ClusterIP vs NodePort vs LoadBalancer?
7. What is Ingress?
8. How does service discovery work?
9. What is etcd?
10. How does Kubernetes self-healing work?
11. What are ConfigMaps and Secrets?
12. What are liveness and readiness probes?
13. How does HPA work?
14. What is a PVC?
15. What is Helm?
16. How do you debug CrashLoopBackOff?
17. How do you debug ImagePullBackOff?
18. How do you roll back a deployment?

## AWS

1. EC2 vs ECS vs EKS?
2. What is Fargate?
3. What is S3?
4. What is CloudFront?
5. What is an ALB?
6. What is a VPC?
7. Public vs private subnet?
8. What are security groups?
9. What is IAM?
10. How do applications securely access AWS services?
11. How would you deploy React and Node on AWS?
12. How would you design a highly available architecture?

## Production Engineering

1. How do you achieve zero downtime?
2. How do you design a deployment rollback?
3. What is canary deployment?
4. What is blue-green deployment?
5. How do you handle database migrations?
6. How do you monitor a production system?
7. How do you troubleshoot high latency?
8. How do you investigate increased error rates?
9. How do you manage secrets?
10. How do you design disaster recovery?

---

# 6. Staff Engineer and Lead Engineer Scenario Questions

These are especially important because seniority is not measured by how many Docker commands you know.

It is measured by your ability to make engineering decisions.

## Scenario 1: Production deployment failure

A new release has been deployed. Users are receiving 500 errors.

Discuss:

- How do you identify the affected service?
- How do you investigate logs and metrics?
- How do you determine whether the issue is application-related or infrastructure-related?
- When would you roll back?
- How do you communicate the incident?
- How do you prevent recurrence?

## Scenario 2: Sudden traffic increase

Your Node.js API normally handles 1,000 requests per minute. Suddenly, traffic increases to 50,000 requests per minute.

Discuss:

- Load balancing.
- Horizontal scaling.
- Node.js concurrency.
- Database connection pools.
- Caching.
- Rate limiting.
- Queue-based processing.
- Autoscaling.
- Monitoring and alerting.

## Scenario 3: High latency

Your API response time increases from 200 ms to 3 seconds.

Discuss:

- Application profiling.
