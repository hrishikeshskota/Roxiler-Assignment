# Store Ratings Platform

Full-stack app for rating stores. Built with **NestJS**, **MySQL**, and **React**.

## Features

- Single login for all roles (JWT)
- **Admin**: dashboard stats, add users/stores, filterable sortable listings, user details
- **Normal user**: signup, browse/search stores, submit/update ratings (1–5)
- **Store owner**: view raters and average store rating
- Shared validations (name, email, address, password)

## Project structure

```
backend/     NestJS API + TypeORM
frontend/    React (Vite)
```

## Setup

### 1. MySQL

Create the database:

```sql
CREATE DATABASE store_ratings;
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# edit .env with your MySQL credentials
npm install
npm run start:dev
```

On first run, if `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set in `.env`, a default admin is created.

Default seed (from `.env.example`):

- Email: `admin@example.com`
- Password: `Admin@123`

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

## API overview

| Method | Path | Role | Description |
|--------|------|------|-------------|
| POST | `/auth/register` | public | Normal user signup |
| POST | `/auth/login` | public | Login |
| PUT | `/auth/password` | all | Change password |
| GET | `/dashboard/stats` | ADMIN | Dashboard counts |
| GET/POST | `/users` | ADMIN | List / create users |
| GET | `/users/:id` | ADMIN | User details |
| GET/POST | `/stores` | ADMIN/USER | Admin list / user browse |
| GET | `/stores/owner/dashboard` | STORE_OWNER | Owner dashboard |
| POST/PUT | `/ratings` | USER | Submit / update rating |

Query params for admin lists: `name`, `email`, `address`, `role`, `sortBy`, `sortDir`.

## Notes

- TypeORM `synchronize: true` is enabled for easy local setup. Use migrations in production.
- Store owners are created automatically when an admin adds a store.
- A store owner account can only own one store in this schema.

## Tech

- NestJS 10, TypeORM, MySQL, JWT, class-validator
- React 18, React Router, Vite
"# Roxiler-Assignment" 
