# ResumeForge

ResumeForge is a full-stack web application for creating, editing, and managing professional resumes online. Users can sign up and log in securely (JWT-based auth), then build a resume from scratch or start from a ready-made template.

**Stack:** Angular (standalone components) · Node.js + Express · MySQL · JWT


🌐 Live Demo

ResumeForge is live and deployed! Check it out here: https://glistening-victory-production-6ab5.up.railway.app

Note: The live link currently opens reliably on mobile devices. If it doesn't load on desktop/laptop browsers, please try accessing it from your phone instead — this is a known issue currently being investigated.


## Project structure

```
ResumeForge/
├── backend/          Node/Express REST API + MySQL
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/auth.js
│   ├── routes/
│   ├── schema.sql
│   ├── server.js
│   └── .env.example
└── frontend/         Angular app
    └── src/app/
        ├── components/ (login, register, dashboard, template-gallery, resume-editor, navbar)
        ├── services/   (auth.service.ts, resume.service.ts)
        ├── guards/     (auth.guard.ts)
        └── interceptors/ (auth.interceptor.ts)
```

## Features

- User registration & login with hashed passwords (bcrypt) and JWT tokens
- Protected routes on both frontend (route guard) and backend (auth middleware)
- Browse starter templates, or start a resume from scratch
- Resume editor with dynamic experience, education, and skills sections (Angular reactive forms + FormArray)
- Full CRUD on resumes, scoped to the logged-in user
- Resume content stored as JSON in MySQL for flexibility

## Prerequisites

- Node.js 18+ and npm
- MySQL 8+
- Angular CLI (`npm install -g @angular/cli`)

## Setup

### 1. Database

```bash
mysql -u root -p < backend/schema.sql
```

This creates the `resumeforge` database with `users`, `resumes`, and `templates` tables, and seeds three starter templates.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your MySQL credentials and a JWT secret
npm run dev
```

The API runs on `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 3. Frontend

```bash
cd frontend
npm install
ng serve
```

The app runs on `http://localhost:4200`.

## API Endpoints

| Method | Endpoint             | Auth | Description              |
|--------|-----------------------|------|--------------------------|
| POST   | /api/auth/register    | No   | Create account           |
| POST   | /api/auth/login       | No   | Log in, get JWT          |
| GET    | /api/auth/profile     | Yes  | Get current user         |
| GET    | /api/templates         | No   | List resume templates    |
| GET    | /api/resumes            | Yes  | List my resumes          |
| GET    | /api/resumes/:id        | Yes  | Get one resume           |
| POST   | /api/resumes            | Yes  | Create resume            |
| PUT    | /api/resumes/:id        | Yes  | Update resume            |
| DELETE | /api/resumes/:id        | Yes  | Delete resume            |

## Notes

- JWT is sent as `Authorization: Bearer <token>` and attached automatically by the Angular HTTP interceptor.
- `resume.content` is stored as a MySQL JSON column, so the schema can evolve without migrations for every new resume field.
