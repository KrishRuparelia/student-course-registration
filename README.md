# Student Course Registration System

Full-stack web app for students to register, login, view courses, and enroll.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JS (Fetch API, DOM)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT, bcrypt

## Quick Start
1. **Backend Setup** (new terminal):
   ```
   cd backend
   npm install
   npm run dev
   ```
2. **Seed Data** (run once):
   ```
   node seed.js
   ```
3. **Frontend**: Open `frontend/index.html` in browser

## API Endpoints
- `POST /api/auth/register` - `{username, email, password}`
- `POST /api/auth/login` - `{email, password}` → JWT
- `GET /api/courses` - List courses
- `POST /api/enrollments` - `{courseId}` (auth required)
- `GET /api/enrollments/my` - Student enrollments (auth required)

## Features
- Responsive UI
- Form validation
- Secure auth & enrollment (no duplicates)
- Real-time updates

**Live Demo**: Update with deployed URL
