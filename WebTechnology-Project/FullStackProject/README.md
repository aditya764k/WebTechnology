# DKTE Lost & Found Portal

A full-stack web application for the students and staff of DKTE College to report lost items and claim found items on campus.

## Tech Stack
- **Frontend**: React 18 (Vite), React Router v6, Axios, Socket.IO Client
- **Backend**: Node.js, Express.js, Socket.IO
- **Database**: MySQL 8.0

## Setup Instructions

### 1. Database Setup
1. Create a MySQL database (e.g., `dkte_lost_found`).
2. Run `database/schema.sql` to create tables.
3. Run `database/seed.sql` to insert sample data.

### 2. Backend Setup
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and fill in your database credentials and JWT secrets.
4. Start the server:
   - Development: `npm run dev`
   - Production: `npm start`

### 3. Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` (if applicable) or ensure `VITE_API_URL` and `VITE_SOCKET_URL` are correct in `src/utils/constants.js`.
4. Start the dev server: `npm run dev`

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `DB_HOST` | MySQL host |
| `DB_USER` | MySQL user |
| `DB_PASS` | MySQL password |
| `DB_NAME` | MySQL database name |
| `JWT_SECRET` | Secret key for access tokens |
| `JWT_REFRESH_SECRET` | Secret key for refresh tokens |
| `CLIENT_URL` | Frontend URL for CORS (e.g., http://localhost:5173) |

## Default Test Users
- **Admin**: `admin@dkte.ac.in` / `Admin@123`
- **Student**: `student1@dkte.ac.in` / `Student@123`
