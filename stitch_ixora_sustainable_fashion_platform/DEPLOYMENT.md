# IXORA Sustainable Fashion Platform — Deployment Guide

## Architecture
- **Frontend (`frontend/`)**: React + Vite + Tailwind CSS + Three.js (deployed to **Cloudflare Pages**)
- **Backend (`backend/`)**: Node.js + Express + Mongoose (deployed to **Render**)
- **Database**: **MongoDB Atlas**

---

## 1. Local Setup

### A. Connect MongoDB Atlas
1. Open `backend/.env` (never commit this file).
2. Set `MONGODB_URI` to your MongoDB Atlas connection string:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ixora_db?retryWrites=true&w=majority
   FRONTEND_URL=http://localhost:5173
   ```
3. Seed the 37 IXORA products and 5 categories into MongoDB:
   ```bash
   cd backend
   npm run seed
   ```

### B. Run Backend Locally
```bash
cd backend
npm install
npm run dev
```
API runs at `http://localhost:5000/api` (`GET /api/health` checks Express & MongoDB status).

### C. Run Frontend Locally
```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173` (uses `VITE_API_BASE_URL=http://localhost:5000/api` from `frontend/.env`).

---

## 2. Production Build & Start Commands

- **Frontend Build Command**: `npm run build` (inside `frontend/`, outputs to `frontend/dist`)
- **Backend Start Command**: `npm start` (inside `backend/`, runs `node server.js`)

---

## 3. Deploy Backend to Render
1. Push repository to GitHub (`.gitignore` excludes `backend/.env` and `frontend/.env`).
2. Create a **New Web Service** on Render:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add **Environment Variables** in Render:
   - `PORT` = `10000` (or Render default)
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `FRONTEND_URL` = your Cloudflare Pages URL (e.g. `https://ixora-fashion.pages.dev`)

---

## 4. Deploy Frontend to Cloudflare Pages
1. Create a **New Project** on Cloudflare Pages connected to your GitHub repo:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
2. Add **Environment Variable** in Cloudflare Pages:
   - `VITE_API_BASE_URL` = `https://your-render-service.onrender.com/api`
3. Add a `_redirects` file in `frontend/public/_redirects` with `/* /index.html 200` if using direct URL refreshes on SPA routes.
