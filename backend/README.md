# Agentic Calendar Assistant: Backend

Backend for the Agentic Calendar Assistant, built with Node.js, TypeScript, Express and PostgreSQL.

> **Status:** project setup only. `src/index.ts` is still empty, so there are no API endpoints yet.

## Tech stack

- [Express 5](https://expressjs.com/) for the HTTP server
- [PostgreSQL 16](https://www.postgresql.org/) with [`pg`](https://node-postgres.com/)
- [Zod](https://zod.dev/) for validation
- TypeScript, with [`tsx`](https://tsx.is/) for development

## Prerequisites

- Node.js and npm
- Docker with Docker Compose (for the database)

## Getting started

1. Start PostgreSQL from the `backend` folder:

   ```bash
   docker compose -f ../docker-compose.yml up -d
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in `backend`:

   ```env
   PORT=
   DATABASE_URL=postgresql://postgres:<password>@localhost:5442/agentic_calendar_app_db
   APP_URL=
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Environment variables

| Variable       | Description                                                  |
| -------------- | ------------------------------------------------------------ |
| `PORT`         | Port the backend listens on                                  |
| `DATABASE_URL` | PostgreSQL connection string                                 |
| `APP_URL`      | URL of the frontend app, for example `http://localhost:3000` |

The database password is set in `../docker-compose.yml`. Do not commit `.env`.

## Scripts

| Command         | Description                             |
| --------------- | --------------------------------------- |
| `npm run dev`   | Run the server and restart on changes   |
| `npm run build` | Compile TypeScript to `dist/`           |
| `npm start`     | Run the compiled server from `dist/`    |
