# InternTrack — Full Stack Internship Application Tracker

A full stack web application built for the Full Stack Web Development Internship Project 2026. Users can register, log in securely with JWT authentication, and track their internship applications with full CRUD functionality.

## Tech Stack
- **Frontend:** React.js (Vite), Bootstrap 5, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose) + MySQL reference schema (`database/schema.sql`)
- **Authentication:** JWT (`jsonwebtoken`) & Password Hashing (`bcryptjs`)

## Project Structure
- `client/` — React frontend application
- `server/` — Express REST API, Mongoose models, JWT auth middleware
- `database/schema.sql` — MySQL relational schema & sample JOIN query

## Local Setup

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Update MONGO_URI and JWT_SECRET in .env
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev

```
Open `http://localhost:5173` in your browser.

## Deployment
- **Backend:** Deploy `server/` on Render and set `MONGO_URI` (MongoDB Atlas) and `JWT_SECRET` in environment variables.
- **Frontend:** Deploy `client/` on Netlify or Vercel and set `VITE_API_URL` to your Render backend URL + `/api`.

