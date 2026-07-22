# IT Asset Management System — ITAMS

ITAMS is a simple internship project for managing IT assets at a basic level. The current version includes one login page, three predefined user roles, three role-based dashboards, a working Express login backend, and a prepared MySQL foundation for future database integration.

This project is intentionally small and beginner-friendly. It focuses on learning how a React frontend, Express backend, and future MySQL database work together.

---

## Current Project Scope

### Included in the current project

- Admin login
- Asset Manager login
- Employee login
- Admin dashboard
- Asset Manager dashboard
- Employee dashboard
- Role-based frontend routing
- Temporary backend users stored in `backend/src/data/users.js`
- MySQL schema preparation in `database/schema.sql`

### Not included yet

- Real asset records
- Asset CRUD
- User CRUD
- Maintenance requests
- Reports
- Vendors
- Notifications
- Real database authentication

The dashboards currently show mock statistics only. They are read-only and do not connect to a database.

---

## Current Working Status

| Feature | Status |
| --- | --- |
| Frontend | Working |
| Backend login API | Working |
| Temporary in-memory authentication | Working |
| Role-based dashboards | Working |
| MySQL schema | Prepared |
| MySQL connection | Not enabled |
| bcrypt password checking | Not enabled |

The application currently runs without MySQL. You only need Node.js and npm to start the frontend and backend.

---

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend

- Node.js
- Express
- CORS
- dotenv

### Future database integration

- MySQL
- mysql2
- bcrypt

The packages `mysql2` and `bcrypt` are intentionally not required for the current temporary version. They will be installed only when the real MySQL migration begins.

---

## Final Folder Structure

```text
itams/
├── README.md
├── .gitignore
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── eslint.config.js
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── utils/
│
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js
│       ├── app.js
│       ├── config/
│       ├── routes/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── data/
│       └── middleware/
│
└── database/
    ├── schema.sql
    └── seed.sql
```

### Folder explanations

| Folder / file | Purpose |
| --- | --- |
| `frontend/src/pages` | Full page components such as Login and dashboards |
| `frontend/src/components` | Reusable UI pieces such as layout and route guards |
| `frontend/src/context` | Shared React state, including authentication |
| `frontend/src/services` | Frontend API calls through Axios |
| `backend/src/routes` | Defines API URLs such as `/api/auth/login` |
| `backend/src/controllers` | Reads HTTP input and sends HTTP responses |
| `backend/src/services` | Contains authentication business logic |
| `backend/src/repositories` | Reads user data from the array or future database |
| `backend/src/data` | Temporary users used during the learning phase |
| `backend/src/middleware` | Shared Express behaviour such as errors and 404 handling |
| `backend/src/config` | Environment values and future database configuration |
| `database` | SQL files for future MySQL setup |

---

## Three Users and Roles

These credentials are for the temporary educational version only. Do not use them in production.

### Admin

- Email: `admin@itams.com`
- Password: `admin123`
- Dashboard: `/admin/dashboard`

### Asset Manager

- Email: `manager@itams.com`
- Password: `manager123`
- Dashboard: `/asset-manager/dashboard`

### Employee

- Email: `employee@itams.com`
- Password: `employee123`
- Dashboard: `/employee/dashboard`

---

## Dashboard Contents

All dashboard statistics are mock frontend values. They are not read from MySQL.

### Admin dashboard

- Total Users
- Total Assets
- Asset Managers
- Assets Under Maintenance

### Asset Manager dashboard

- Total Managed Assets
- Available Assets
- Assigned Assets
- Assets Under Maintenance

### Employee dashboard

- My Assigned Assets
- Active Assets
- Assets Under Service

---

## Authentication Flow

### Current flow

```text
LoginPage
→ AuthContext
→ frontend authService
→ Axios
→ POST /api/auth/login
→ Express route
→ controller
→ service
→ repository
→ temporary users array
```

### What each stage does

1. **LoginPage** — The user enters email and password.
2. **AuthContext** — Stores the logged-in user and handles logout.
3. **frontend authService** — Sends the login request to the backend.
4. **Axios** — Makes the HTTP request using `VITE_API_BASE_URL`.
5. **Express route** — Matches the URL `/api/auth/login`.
6. **Controller** — Reads the request body and returns the HTTP response.
7. **Service** — Validates credentials using business rules.
8. **Repository** — Finds the user in the temporary users array.
9. **temporary users array** — Stores the three sample users for now.

### Future flow after MySQL migration

```text
LoginPage
→ AuthContext
→ frontend authService
→ Axios
→ Express
→ controller
→ service
→ repository
→ MySQL users table
```

Only backend data access and password comparison should change during migration. The frontend login page and API response shape should stay the same.

---

## Backend Architecture

### Route

Matches an API URL and forwards the request to the correct controller.

### Controller

Reads HTTP input from the request and returns the HTTP response.

### Service

Contains authentication business logic such as credential validation.

### Repository

Reads user data from the current array or, in the future, from MySQL.

### Data file

Stores temporary users during the learning phase in `backend/src/data/users.js`.

### Middleware

Handles shared Express behaviour such as missing routes and server errors.

### Environment configuration

Keeps ports, frontend origins, and future database credentials outside source code.

### Database connection pool

A pool reuses database connections efficiently instead of opening a new connection for every request. It will be activated later in `backend/src/config/database.js`.

---

## Prerequisites

### Required now

- Node.js
- npm
- A code editor
- A web browser

### Required later for MySQL integration

- MySQL Server
- MySQL Workbench or another MySQL client

MySQL is not required for the current version.

---

## Frontend Setup

```bash
cd frontend
npm install
```

Copy the environment example file:

```text
frontend/.env.example
```

to:

```text
frontend/.env
```

Required value:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Expected frontend URL:

```text
http://localhost:5173
```

---

## Backend Setup

```bash
cd backend
npm install
```

Copy the environment example file:

```text
backend/.env.example
```

to:

```text
backend/.env
```

Example contents:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=itams
```

The `DB_*` values are currently unused. They are prepared for future MySQL integration.

Start the backend:

```bash
npm run dev
```

Expected backend URL:

```text
http://localhost:5000
```

---

## Running the Complete Application

You need two terminals.

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Then open:

```text
http://localhost:5173
```

Start the backend before testing login.

---

## API Endpoints

### Health check

```text
GET /api/health
```

Complete URL:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "ITAMS backend is running"
}
```

### Login

```text
POST /api/auth/login
```

Complete URL:

```text
http://localhost:5000/api/auth/login
```

Request:

```json
{
  "email": "admin@itams.com",
  "password": "admin123"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@itams.com",
      "role": "admin"
    }
  }
}
```

Invalid credentials response:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

Passwords are never returned in API responses.

---

## Testing with Postman or Thunder Client

1. Start the backend.
2. Create a `POST` request.
3. Use `http://localhost:5000/api/auth/login`.
4. Set header `Content-Type: application/json`.
5. Choose raw JSON body.
6. Enter one of the sample credentials.
7. Send the request.
8. Check the returned user role.

### Test cases

| Test | Expected result |
| --- | --- |
| Valid Admin login | HTTP 200, role `admin` |
| Valid Asset Manager login | HTTP 200, role `asset_manager` |
| Valid Employee login | HTTP 200, role `employee` |
| Wrong password | HTTP 401, `"Invalid email or password"` |
| Unknown email | HTTP 401, `"Invalid email or password"` |
| Missing password | HTTP 400, `"Email and password are required"` |
| Health endpoint | HTTP 200, backend running message |

---

## Database Schema Setup

This section is for future migration only.

1. Install MySQL Server.
2. Open MySQL Workbench.
3. Open `database/schema.sql`.
4. Run the script.
5. Confirm that the `itams` database exists.
6. Confirm that the `users` table exists.

### Users table columns

| Column | Purpose |
| --- | --- |
| `id` | Unique user ID |
| `name` | Full name |
| `email` | Login email, unique per user |
| `password_hash` | bcrypt hash, never plain text |
| `role` | One of `admin`, `asset_manager`, or `employee` |
| `created_at` | When the record was created |
| `updated_at` | When the record was last updated |

Only one table exists because the current requirement is login and dashboards only.

---

## Generating bcrypt Hashes Later

bcrypt will be added only during the real MySQL migration.

Install packages:

```bash
cd backend
npm install bcrypt mysql2
```

Generate hashes with Node.js:

```bash
node -e "import('bcrypt').then(async ({default: bcrypt}) => console.log(await bcrypt.hash('admin123', 10)))"
```

```bash
node -e "import('bcrypt').then(async ({default: bcrypt}) => console.log(await bcrypt.hash('manager123', 10)))"
```

```bash
node -e "import('bcrypt').then(async ({default: bcrypt}) => console.log(await bcrypt.hash('employee123', 10)))"
```

Steps:

1. Run each command after installing bcrypt.
2. Copy each generated hash.
3. Replace the matching placeholder in `database/seed.sql`.
4. Do not store plain-text passwords in `password_hash`.

The placeholder values in `seed.sql` are not usable password hashes.

---

## Running the Seed File Later

1. Confirm all placeholders were replaced with valid bcrypt hashes.
2. Open `database/seed.sql`.
3. Run it in MySQL Workbench.
4. Check the `users` table.
5. Confirm all three roles are correct.

Verification query:

```sql
SELECT id, name, email, role
FROM users;
```

Do not display password hashes in normal verification queries.

---

## Exact Future MySQL Migration Path

1. Confirm the temporary-user login still works.
2. Install MySQL Server and MySQL Workbench.
3. Run `database/schema.sql`.
4. Install `mysql2` and `bcrypt` in the backend.
5. Generate valid bcrypt hashes for the three sample passwords.
6. Replace the placeholders inside `database/seed.sql`.
7. Run `database/seed.sql`.
8. Add correct database credentials to `backend/.env`.
9. Enable the mysql2 pool inside `backend/src/config/database.js`.
10. Replace the active temporary implementation in `userRepository.js` with the prepared MySQL queries.
11. Replace the plain-text comparison in `authService.js` with `bcrypt.compare()`.
12. Restart the backend.
13. Test `POST /api/auth/login` using Postman.
14. Test login using the React frontend.

---

## Files Changed During Future Migration

| File | What changes |
| --- | --- |
| `backend/package.json` | Adds `mysql2` and `bcrypt` dependencies |
| `backend/.env` | Uses real database credentials |
| `backend/src/config/database.js` | Enables the MySQL connection pool |
| `backend/src/repositories/userRepository.js` | Switches from array lookup to SQL queries |
| `backend/src/services/authService.js` | Switches to `bcrypt.compare()` |
| `database/seed.sql` | Uses real bcrypt hashes instead of placeholders |

These files should not need structural changes:

- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/context/AuthContext.jsx`
- `frontend/src/services/authService.js`
- `backend/src/routes/authRoutes.js`
- `backend/src/controllers/authController.js`

This is the benefit of the route-controller-service-repository structure.

---

## Temporary Version versus Future MySQL Version

| Area | Current version | Future MySQL version |
| --- | --- | --- |
| User storage | `users.js` | MySQL `users` table |
| Password storage | Temporary plain text | bcrypt hash |
| Password comparison | Direct comparison | `bcrypt.compare()` |
| Repository | Array search | SQL query |
| Frontend | React | React |
| Login endpoint | `/api/auth/login` | `/api/auth/login` |
| Dashboards | Read-only mock data | Initially unchanged |

The frontend API contract remains the same.

---

## Common Errors and Fixes

### Frontend cannot connect to backend

Check:

- Backend is running
- Port is `5000`
- `VITE_API_BASE_URL` is correct
- Frontend was restarted after changing `.env`

### CORS error

Check:

- `FRONTEND_URL` in backend `.env`
- Frontend is running on port `5173`
- Backend was restarted after changing `.env`

### Invalid email or password

Check the exact temporary credentials listed in this README.

### Environment variables not loading

Check:

- File name is exactly `.env`
- File is inside the correct frontend or backend folder
- Development server was restarted

### MySQL service not running

This applies only after database integration. Start MySQL Server first.

### Access denied for MySQL user

Check the database username and password in `backend/.env`.

### Unknown database

Run `database/schema.sql` before using the database.

### Seed placeholders still present

Generate bcrypt hashes before running `database/seed.sql`.

### Invalid bcrypt hash

Ensure the complete generated hash was copied into `seed.sql`.

### Duplicate email error

Email is unique. The seed file uses duplicate-key handling so rerunning it can update existing rows safely.

### Port already in use

Stop the previous process or change the port consistently in both `.env` and frontend configuration.

### Vite environment variable unavailable

Frontend environment variables must begin with `VITE_`.

### Changes not appearing

Restart the correct development server after changing environment files or backend code.

---

## Security Limitations

This project is designed for learning and internship demonstration.

- Temporary passwords are stored as plain text in the backend data file.
- Authentication uses basic frontend localStorage restoration.
- There is no JWT or session validation.
- Frontend route protection is not complete server-side security.
- No protected backend asset endpoints currently exist.
- The current version should not be treated as production authentication.

These limitations are intentional for a beginner project.

---

## Future Scope

Possible future additions, not part of the current project:

- Real asset records
- Asset assignment
- Maintenance requests
- User management
- Reports
- Server-side protected endpoints

None of these are implemented in the current version.

---

## Quick Start Summary

```bash
# Terminal 1
cd backend
npm install
Copy-Item .env.example .env
npm run dev

# Terminal 2
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:5173` and log in with one of the sample credentials.
