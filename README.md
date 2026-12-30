# Agentic Calendar Assistant

A calendar assistant with a Next.js frontend, an Express backend and a PostgreSQL database.

> **Status:** early setup. The backend entry point (`backend/src/index.ts`) is empty, and the frontend still shows the default Next.js starter page.

## Tech stack

| Part     | Technology                                    |
| -------- | --------------------------------------------- |
| Frontend | Next.js 16, React 19, Tailwind CSS 4          |
| Backend  | Node.js, TypeScript, Express 5, Zod           |
| Database | PostgreSQL 16 (Docker Compose), `pg` client   |

## Project structure

```text
.
├── backend/             # Express API (see backend/README.md)
├── frontend/            # Next.js app
└── docker-compose.yml   # PostgreSQL service
```

## Prerequisites

- Node.js and npm
- Docker with Docker Compose

## Getting started

Run these from the project root.

1. Start the database:

   ```bash
   docker compose up -d
   ```

2. Create `backend/.env`:

   ```env
   PORT=8000
   DATABASE_URL=postgresql://postgres:<password>@localhost:5442/agentic_calendar_app_db
   APP_URL=http://localhost:3000
   ```

   Replace `<password>` with `POSTGRES_PASSWORD` from `docker-compose.yml`. Do not commit `.env`.

3. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Then open [http://localhost:3000](http://localhost:3000).

## Stopping the database

```bash
docker compose down
```

Data is kept in the `postgres_data` volume. To delete it as well, run `docker compose down -v`.
