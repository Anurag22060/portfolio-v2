# Portfolio v2

Personal portfolio of Anurag Sawal, a Java full-stack developer. It is a small full-stack app: a Spring Boot API serves the content and receives contact messages, and a React frontend displays it.

> Status: M1 (foundation). The scaffold builds; features are added milestone by milestone.

## Stack

| Part | Tech |
|---|---|
| Backend | Java 21, Spring Boot 4.1, Spring Web, Spring Data JPA, Flyway, Bean Validation, Actuator, PostgreSQL, Maven wrapper |
| Frontend | React, TypeScript, Vite |
| Tests | JUnit 5, Testcontainers (PostgreSQL) |
| CI | GitHub Actions |
| Hosting (planned, free tier) | Vercel (frontend), Render (backend), Neon (PostgreSQL) |

## Layout

```
backend/    Spring Boot API (Maven)
frontend/   React + TypeScript app (Vite)
docs/       Architecture notes
.github/    CI workflow
```

## Run locally

Backend (needs Java 21 and a PostgreSQL database; Docker is only needed for the Testcontainers tests):

```bash
cd backend
./mvnw verify
```

Frontend (needs Node 22):

```bash
cd frontend
npm install
npm run dev
```

## Notes

- No secrets are committed. Configuration comes from environment variables; see `.env.example` files as they are added.
- The backend test that boots the full application against a real PostgreSQL container is skipped automatically when Docker is not installed. It always runs in CI.
