# Backend Developer Internship Assignment

Full-stack project with a scalable REST API, JWT authentication, role-based access control, task CRUD, and a basic React UI.

## Tech Stack

- Backend: Node.js, Express, Prisma ORM
- Auth: bcrypt password hashing + JWT
- Database: PostgreSQL
- Docs: Swagger UI + Postman collection
- Frontend: React + Vite + Axios

## Project Structure

- backend
  - src (controllers, routes, middleware, validators)
  - prisma/schema.prisma
  - docker-compose.yml
  - postman_collection.json
- frontend
  - src/App.jsx (auth + dashboard + task CRUD)

## Features Implemented

- User registration and login APIs
- Password hashing with bcrypt
- JWT authentication middleware
- Role-based access (USER / ADMIN)
- Versioned API routes under /api/v1
- Task CRUD endpoints
- Validation and centralized error handling
- Swagger docs at /api-docs
- Postman collection included
- React UI for register/login, protected dashboard, and task operations

## Environment Check (Current Laptop)

- Installed: Node, npm, git, npx, Docker CLI
- Missing as native binaries: psql, mysql, mongod
- Note: Docker Desktop service must be running to use docker compose

## Quick Start

### 1) Backend setup

1. Open terminal in backend
2. Copy env:
   - Windows PowerShell: `Copy-Item .env.example .env`
3. Start PostgreSQL:
   - Preferred: `docker compose up -d`
4. Install deps:
   - `npm install`
5. Run migration:
   - `npm run prisma:migrate -- --name init`
6. Start API:
   - `npm run dev`

### 2) Frontend setup

1. Open terminal in frontend
2. Copy env:
   - Windows PowerShell: `Copy-Item .env.example .env`
3. Install deps:
   - `npm install`
4. Run app:
   - `npm run dev`

Frontend runs on http://localhost:5173
Backend runs on http://localhost:5000

## API Endpoints

### Auth

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- GET /api/v1/auth/me
- GET /api/v1/auth/users (ADMIN only)

### Tasks

- POST /api/v1/tasks
- GET /api/v1/tasks
- GET /api/v1/tasks/:id
- PATCH /api/v1/tasks/:id
- DELETE /api/v1/tasks/:id

## API Documentation

- Swagger: http://localhost:5000/api-docs
- Postman: backend/postman_collection.json

## Security Notes

- Passwords are hashed with bcrypt (salt rounds: 10)
- JWT required for protected routes
- Role checks enforced for admin-only routes
- Input validation done with Zod
- Basic rate limiting and helmet security headers enabled

## Scalability Note

- Modular structure allows adding new modules per domain (users, tasks, products).
- API versioning (/api/v1) enables non-breaking future versions (/api/v2).
- Prisma with PostgreSQL supports indexing and relational growth.
- Horizontal scaling can be added via container orchestration and load balancing.
- Recommended next improvements: Redis caching for read-heavy endpoints, centralized logging (Winston + ELK), and CI/CD deployment.

## Submission Checklist

- Backend and frontend code present
- Auth + RBAC + CRUD working
- Swagger + Postman docs included
- README setup and scalability note included
