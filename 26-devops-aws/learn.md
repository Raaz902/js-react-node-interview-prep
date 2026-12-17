# AWS, Docker & Deployment

> **In one line:** know how your code gets from **Git to production**: build a container, ship it through CI/CD, run it on AWS behind a load balancer, and watch it with logs and metrics.

---

## 1. The big picture 🗺️

```
Developer ─push─▶ GitHub ─▶ CI/CD (GitHub Actions)
                              │ lint → test → build Docker image → push to ECR
                              ▼
                     Deploy to ECS / EC2 (rolling / blue-green)
                              │
Users ─▶ Route 53 (DNS) ─▶ CloudFront (CDN) ─▶ ALB (load balancer) ─▶ Node containers (multi-AZ)
                                     │                                   │
                                  S3 (React build, uploads)          RDS / MongoDB Atlas, ElastiCache (Redis), SQS
                                                                         │
                                                                     CloudWatch (logs, metrics, alarms)
```

---

## 2. Core AWS services ☁️

| Service | What it is | Interview one-liner |
|---|---|---|
| **EC2** | virtual servers | you manage the OS; choose instance type; use **Auto Scaling Groups** across AZs |
| **S3** | object storage | files/static sites; 11 nines durability; private by default; **pre-signed URLs** for uploads/downloads |
| **IAM** | identity & permissions | users, groups, **roles**, **policies**; **least privilege** |
| **VPC** | your private network | subnets, route tables, security groups |
| **ELB / ALB** | load balancer | ALB = Layer 7 (path/host routing, HTTPS, health checks) |
| **CloudWatch** | monitoring | logs, metrics, alarms, dashboards |
| **ECR** | container registry | stores Docker images |
| **ECS** (+ Fargate) | container orchestration | runs containers; Fargate = no servers to manage |
| **Lambda** | serverless functions | pay per run; good for events/cron; cold starts, 15-min limit |
| **RDS / Aurora** | managed SQL DB | backups, Multi-AZ failover, read replicas |
| **ElastiCache** | managed Redis | caching, sessions |
| **SQS / SNS** | queue / pub-sub | decoupling, background jobs |
| **CloudFront** | CDN | caches content at edge locations |
| **Route 53** | DNS | domains, routing policies, health checks |
| **Secrets Manager / SSM Parameter Store** | secrets & config | no secrets in code |
| **ACM** | TLS certificates | free certs for ALB/CloudFront |

**Region** = geographic area (Mumbai `ap-south-1`). **Availability Zone (AZ)** = separate data centre in a region. Run in **2+ AZs** for high availability.

---

## 3. IAM: roles & policies 🔐

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::my-app-uploads/*"
  }]
}
```

| Concept | |
|---|---|
| **User** | a person/app with long-term credentials (avoid access keys where possible) |
| **Group** | users sharing permissions |
| **Role** | temporary credentials **assumed** by a service (EC2, ECS task, Lambda) ⭐ |
| **Policy** | JSON permissions: Effect, Action, Resource, Condition |
| Evaluation | default **deny** → explicit allow → an explicit **deny always wins** |

> ✅ Give your EC2/ECS app an **IAM role**. Never put AWS access keys in code or `.env` on servers. Enable MFA on root; don't use root daily.

---

## 4. VPC basics 🌐

```
VPC 10.0.0.0/16
├── Public subnet  (AZ-a, AZ-b) → ALB, NAT Gateway        route: 0.0.0.0/0 → Internet Gateway
└── Private subnet (AZ-a, AZ-b) → app servers, databases   route: 0.0.0.0/0 → NAT (outbound only)
```

| | Security group | Network ACL |
|---|---|---|
| Level | instance (ENI) | subnet |
| State | **stateful** (return traffic allowed automatically) | stateless |
| Rules | allow only | allow + deny |

Rule of thumb: only the **load balancer** is public. App servers accept traffic **only from the ALB's security group**; the DB accepts only from the **app's** security group.

---

## 5. Docker: images & containers 🐳

| Image | Container |
|---|---|
| a read-only **template** (app + dependencies + OS layers) | a **running instance** of an image |
| like a class | like an object |
| built from a Dockerfile | `docker run` |

| Container | Virtual machine |
|---|---|
| shares the host **kernel**, starts in seconds, MBs | full guest OS, minutes, GBs |

**Why Docker:** "works on my machine" → same environment everywhere; easy scaling; isolation.

### A production Dockerfile for Node (multi-stage)

```dockerfile
# ---- build stage ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                       # install exact versions from the lockfile
COPY . .
RUN npm run build                # e.g. compile TypeScript

# ---- runtime stage ----
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev            # no dev dependencies in production
COPY --from=build /app/dist ./dist
USER node                        # don't run as root
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]
```

| Best practice | Why |
|---|---|
| Copy `package*.json` **before** the source | layer caching: dependencies only reinstall when they change |
| Multi-stage builds | small images, no build tools in production |
| `.dockerignore` (`node_modules`, `.env`, `.git`) | smaller, no secrets in the image |
| Small base (`alpine`/`slim`), pinned versions | size, security, reproducibility |
| Non-root `USER` | security |
| One process per container; config via env vars | 12-factor apps |

```bash
docker build -t myapp:1.0 .
docker run -d -p 3000:3000 --env-file .env --name api myapp:1.0
docker ps        docker logs -f api        docker exec -it api sh        docker stop api
```

---

## 6. Docker Compose 🎼

Run a **multi-container** app locally with one command.

```yaml
# docker-compose.yml
services:
  api:
    build: .
    ports: ["3000:3000"]
    env_file: .env
    environment:
      MONGO_URI: mongodb://mongo:27017/app      # service name = hostname
      REDIS_URL: redis://redis:6379
    depends_on: [mongo, redis]
  mongo:
    image: mongo:7
    volumes: [mongo-data:/data/db]               # data survives restarts
  redis:
    image: redis:7-alpine
volumes:
  mongo-data:
```

```bash
docker compose up -d --build      docker compose logs -f api      docker compose down
```

---

## 7. Nginx 🟩

Used as a **reverse proxy** in front of Node.

```nginx
upstream node_app {
  server 127.0.0.1:3000;
  server 127.0.0.1:3001;          # load-balance across instances
}

server {
  listen 443 ssl http2;
  server_name myapp.com;
  ssl_certificate     /etc/letsencrypt/live/myapp.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/myapp.com/privkey.pem;

  gzip on;
  client_max_body_size 10M;

  location / {                     # React build (SPA)
    root /var/www/app;
    try_files $uri /index.html;    # client-side routing
  }

  location /api/ {
    proxy_pass http://node_app;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }

  location /socket.io/ {           # WebSockets
    proxy_pass http://node_app;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
```

Jobs: **TLS termination**, load balancing, serving static files fast, gzip, caching, rate limiting, hiding the app servers. Behind a proxy, set `app.set('trust proxy', 1)` in Express so `req.ip` and secure cookies work.

---

## 8. CI/CD pipelines 🔁

| CI (Continuous Integration) | CD (Continuous Delivery / Deployment) |
|---|---|
| every push: install → lint → test → build | automatically release to staging/production |

```yaml
# .github/workflows/deploy.yml
name: CI/CD
on:
  push: { branches: [main] }
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4     # OIDC role, no stored keys
        with: { role-to-assume: ${{ secrets.AWS_ROLE_ARN }}, aws-region: ap-south-1 }
      - run: |
          aws ecr get-login-password | docker login --username AWS --password-stdin $ECR
          docker build -t $ECR/api:${{ github.sha }} .
          docker push $ECR/api:${{ github.sha }}
      - run: aws ecs update-service --cluster prod --service api --force-new-deployment
```

> 💡 Tag images with the **git commit SHA** (not just `latest`) → you always know what's running and can roll back to an exact version.

---

## 9. Git branching & merging 🌿

| Strategy | How |
|---|---|
| **Feature branch / GitHub Flow** ⭐ | `main` always deployable; `feature/xyz` → PR → review → merge → deploy |
| Git Flow | `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` (more ceremony) |
| Trunk-based | tiny, frequent merges to main + **feature flags** |

| Merge | Rebase | Squash |
|---|---|---|
| keeps history, adds a merge commit | rewrites your commits on top of main → linear history | all branch commits → one commit |
| safe for shared branches | **never rebase shared/public branches** | clean main history |

```bash
git checkout -b feature/payment-retry
git add . && git commit -m "feat: retry failed payment webhooks"
git fetch origin && git rebase origin/main     # update your branch
git push -u origin feature/payment-retry       # open a PR
git revert <sha>      # undo a commit safely on a shared branch (new commit)
git cherry-pick <sha> # copy one commit to another branch (hotfix)
git stash             # park uncommitted work
```

**Merge conflict:** Git can't auto-merge the same lines → open the file, choose/combine changes between `<<<<<<<` and `>>>>>>>`, test, `git add`, continue.

---

## 10. Environment config, logging & monitoring 📋

**Environments:** dev → staging (production-like) → production. Same code, **different config** via environment variables (12-factor). Validate env at startup; secrets from **Secrets Manager / SSM**.

**Logging:** structured JSON logs (`pino`), log levels (error/warn/info/debug), **request/correlation id**, never log passwords/tokens/card numbers, ship to **CloudWatch / ELK / Datadog**.

**Monitoring & alerts:** CPU, memory, latency p95/p99, error rate (5xx), DB connections, queue length → **CloudWatch alarms** → Slack/PagerDuty. **Health check** endpoint (`/health`) for the load balancer.

---

## 11. Production deployment & rollback 🚀

| Strategy | How | Rollback |
|---|---|---|
| **Rolling** | replace instances a few at a time | redeploy the previous version |
| **Blue-green** | run new (green) next to old (blue); switch traffic at once | switch back instantly ⭐ |
| **Canary** | send 5% of traffic to the new version, watch metrics, increase | route 100% back to old |
| Feature flags | deploy code switched off; turn on for some users | turn the flag off (no deploy) |

**Rollback checklist:**
- Keep previous **image tags** → redeploy the last good SHA.
- **Database migrations must be backward compatible** (expand → migrate → contract): add a new column first, deploy code that uses it, remove the old column **later**. Otherwise you can't roll back the code.
- Automate rollback on failed health checks (ECS deployment circuit breaker).

---

## ✅ Key takeaways

- App in private subnets behind an ALB in 2+ AZs; DB not public.
- Apps use **IAM roles**, least privilege; secrets in Secrets Manager.
- Docker: multi-stage, `npm ci`, non-root, `.dockerignore`, layer caching.
- CI on every PR; CD from main; images tagged with the commit SHA.
- Blue-green/canary for safe releases; backward-compatible DB migrations make rollback possible.
