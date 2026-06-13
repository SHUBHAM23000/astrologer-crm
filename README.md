# Astrologer CRM

Astrologer CRM is a full-stack final year project for managing astrologer profiles, client appointments, and dashboard metrics. It includes JWT authentication, search, CRUD workflows, and a polished admin UI.

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Spring Boot, Spring Security, JWT, Spring Data JPA
- Database: MySQL
- API Testing: Postman

## Features

- Login and register with JWT authentication
- Add, edit, delete, and view astrologers
- Search astrologers by name and specialization
- Create, update, delete, and track appointments
- Dashboard with summary statistics
- Seeded demo data for quick evaluation

## Project Structure

- `backend/` Spring Boot REST API
- `frontend/` React admin dashboard
- `postman/` API collection for testing
- `docker-compose.yml` MySQL local setup

## Prerequisites

- Java 21+
- Maven 3.9+
- Node.js 20+
- MySQL 8+

## Local Setup

1. Start MySQL:

```bash
docker compose up -d
```

2. Run the backend:

```bash
cd backend
mvn spring-boot:run
```

3. Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Backend defaults are already set for local development. You can override them with a `.env` workflow or shell variables:

- `DB_URL`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`
- `VITE_API_URL`

## Demo Login

- Email: `admin@astrolager.com`
- Password: `Admin@12345`

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/astrologers`
- `POST /api/astrologers`
- `PUT /api/astrologers/{id}`
- `DELETE /api/astrologers/{id}`
- `GET /api/appointments`
- `POST /api/appointments`
- `PUT /api/appointments/{id}`
- `DELETE /api/appointments/{id}`
- `GET /api/dashboard/stats`

## Notes for Submission

- Record a 5 to 10 minute demo showing login, astrologer CRUD, appointment management, and dashboard stats.
- Keep `AI_USAGE.md` in the repository to document AI-assisted development.
- Include the Postman collection in `postman/` when sharing the GitHub repository.