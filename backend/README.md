# Backend — MERN Learning Project

This document describes the Express backend (location: `backend/`) for the MERN Learning project. It lists setup instructions, required environment variables, API endpoints (detailed), middleware behavior, important controllers and data models, and testing/run instructions.

## Quick summary
- Entry point: `app.js`
- Framework: Express + Mongoose
- Auth: JWT in cookies or Authorization header (Bearer) / `headers.token`
- File uploads: `multer` via middleware in `middleware/multer.js` and served from `/uploads`
- Payments: Razorpay integration (`razorpay` package)
- AI: Google Generative AI usage in course routes (requires `GOOGLE_API_KEY`)

## Setup
1. Ensure you have Node.js installed.
2. Install dependencies in `backend/`:

```powershell
cd backend
npm install
```

3. Environment variables (create a `.env` in `backend/`):

- `PORT` — server port (e.g. `3000`)
- `MONGO_URI` — MongoDB connection string (used by `config/db.js`)
- `JWT_SEC` — secret used to sign JWT tokens
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` — for Razorpay payments
- `GOOGLE_API_KEY` — for Generative AI features (optional)

4. Start the server (PowerShell example):

```powershell
$env:PORT=3000; node app.js
```

Note: `nodemon` is listed in devDependencies — you can run `npx nodemon app.js` for automatic reloads during development.

## App wiring and static assets
- `app.js` mounts three route groups under the `/user` prefix:
  - `userRoutes.js` — authentication, profile, and progress
  - `courseRoutes.js` — course listing, lectures, checkout, Razorpay verification, and AI doubt assistant
  - `adminRoutes.js` — admin-only endpoints (create course, add lectures, delete, stats, user management)
- Static uploads are served from `/uploads` (via `app.use('/uploads', express.static('uploads'))`).

## Authentication & middleware
- `isLoggedIn` (in `middleware/isLoggedIn.js`):
  - Accepts token from `Authorization: Bearer <token>`, `headers.token`, or cookie `token`.
  - Verifies JWT using `JWT_SEC` and sets `req.user = decoded`.
  - Returns 401 when token not present, 403 when invalid.

- `isAdmin` (in `middleware/isAdmin.js`):
  - Expects token in `headers.token` specifically (note: currently not reading cookies).
  - Verifies token and fetches the user from the DB to check `user.role` / `user.mainrole` for admin permissions.

- `multer` middleware (in `middleware/multer.js`) is used for handling file uploads in admin routes.

## API Endpoints (detailed)
All endpoints are mounted under `/user` by `app.js`. Below is a concise list with method, path, purpose and auth requirements.

User / Auth routes (`backend/routes/userRoutes.js`)
- GET `/user/login` — (simple route) returns login page placeholder
- POST `/user/login` — Authenticate user. Request body: { email, password }. On success, sets cookie `token` and returns user and token.
- GET `/user/register` — (simple route) returns register page placeholder
- POST `/user/register` — Create a new user. Request body: { name, email, contact, age, password }. On success returns token and public user info.
- GET `/user/me` — (auth required) Returns current user's profile (excludes password, __v, timestamps). Uses `isLoggedIn` middleware.
- POST `/user/logout` — Clears cookie `token` and logs the user out.

Progress
- POST `/user/progress` — (auth required) Add progress entry for a user. (Controller: `coursesFunction/AddProgress`)
- GET `/user/progress` — (auth required) Get user's progress entries. (Controller: `coursesFunction/GetAllProgress`)

Course and Lectures (`backend/routes/courseRoutes.js`)
- GET `/user/course/all` — List all published courses (public)
- GET `/user/course/:id` — (auth required) Get full course details for course id
- GET `/user/lectures/:id` — (auth required) Get list of lectures for specified course id
- GET `/user/lecture/:id` — (auth required) Fetch single lecture by id
- GET `/user/mycourses` — (auth required) List courses the current user has access to (purchases/enrolled)
- POST `/user/course/checkout/:id` — (auth required) Start checkout for given course id (Razorpay integration)
- POST `/user/verification/:id` — (auth required) Verify payment/callback for given course id
- POST `/user/ask-doubt` — (optional auth) Ask a doubt; server uses Google Generative AI to generate a reply. Body: { question, detailed, lectureId }

Admin Routes (`backend/routes/adminRoutes.js`) — All require `isLoggedIn` && `isAdmin`
- POST `/user/course/new` — Create new course (multipart upload handled by `multer`). Controller: `controller/admin.js`
- POST `/user/course/:id` — Add lecture(s) to course id (multipart)
- DELETE `/user/lecture/:id` — Delete lecture by id
- DELETE `/user/cousre/:id` — Delete course by id (note: route file has a typo `cousre` — be careful when calling)
- GET `/user/stats` — Get platform stats (users, revenue, etc.)
- GET `/user/users` — List all users
- PUT `/user/user/:id` — Update user role (promote/demote). Controller: `controller/UpdateRole.js`

Notes and caveats
- Some endpoints in admin routes expect an upload middleware and thus multipart/form-data.
- The `isAdmin` middleware currently looks for `headers.token` (not the cookie). When calling admin endpoints from client code, include token in headers (or update middleware to read cookies consistently).
- The admin route contains a typo `DELETE /cousre/:id` — consider fixing to `/course/:id`.

## Controllers and business logic
- Controllers are located in `backend/controller/` and `backend/coursesFunction/` and `backend/lecturesFuction/`.
- Payments and checkout logic lives under `backend/coursesFunction/CheckOut.js` and `paymentVarification.js`.
- Lecture/course management is handled by `controller/admin.js`, `addLectureByAdmin.js`, `deleteLectureByAdmin.js`, `deleteCourseByAdmin.js`.

## Models
- Mongoose models are in `backend/models/`:
  - `userModel.js` — user schema (authentication, roles, contact info)
  - `courseModel.js` — course metadata and lecture references
  - `lectureModel.js` — lecture info and video/file references
  - `paymentModel.js` — payment records
  - `ProgressModel.js` — progress tracking per user per lecture

Open the model files for exact field definitions.

## Logging and error handling
- `userRoutes.js` includes an error-handling middleware that returns 400 and logs the error message.

## Testing and verification
- You can test endpoints using Postman or curl. For endpoints requiring auth, either use the cookie returned by login or include an `Authorization: Bearer <token>` header or `token` header depending on route expectations.

## Next steps / recommendations
- Make `isAdmin` accept cookie tokens for consistency or force admin clients to pass token header explicitly.
- Fix the `cousre` typo in adminRoutes.
- Add `start` and `dev` scripts to `package.json` for easier startup (e.g., `"start": "node app.js", "dev": "nodemon app.js"`).

---
Generated by code scan on project workspace.
