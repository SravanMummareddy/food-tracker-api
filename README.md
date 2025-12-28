# Food Tracker API

Backend API for a calorie/food tracking app.

## Tech
- Node.js + Express
- Postgres
- Prisma ORM

## Setup (local)
1. Install deps
   - npm install
2. Start DB (Docker)
   - docker compose up -d
3. Run migrations
   - npx prisma migrate dev
4. Start server
   - npm run dev

## Endpoints
- GET /health
