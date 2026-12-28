# Scam-Shield

Starter setup for the ScamShield project: a React frontend and an Express backend connected to PostgreSQL.
Login, signup, the database tables and the real UI are not built yet.

| Folder | Stack | Address |
|---|---|---|
| `frontend/` | React 18, TypeScript, Vite, Tailwind CSS 3, React Router 6 | http://localhost:5173 |
| `backend/` | Express 4, TypeScript, Prisma 6 (PostgreSQL) | http://localhost:4000 |

## What you need

- Windows 10 or 11
- [Node.js](https://nodejs.org) 20 or newer (includes npm)
- [Git](https://git-scm.com/download/win)

You do not need to install PostgreSQL. Prisma runs a local database for you.

## Install (first time only)

Open PowerShell and run:

```powershell
git clone https://github.com/mchowdhury222057-dev/Scam-Shield.git
cd Scam-Shield

cd backend
npm install
Copy-Item .env.example .env

cd ..\frontend
npm install
```

If PowerShell says that running scripts is disabled, type `npm.cmd` instead of `npm` (and `npx.cmd` instead of `npx`).

## Run

Use three PowerShell windows, all opened in the `Scam-Shield` folder. Start them in this order and keep them open.

**Window 1: database**

```powershell
cd backend
npm run db:start
```

The first start can take a little longer. Wait until it says the server is running.

**Window 2: backend**

```powershell
cd backend
npm run dev
```

**Window 3: frontend**

```powershell
cd frontend
npm run dev
```

## Check that it works

- http://localhost:4000/api/health should show `{"status":"ok","database":"up"}`.
- http://localhost:5173 should show links to the Home, Login and Signup pages.

Press `Ctrl+C` in each window to stop everything. If the database keeps running, run `npm run db:stop` in `backend`.

## Where to add things

| Work | Place |
|---|---|
| Database models | `backend/prisma/schema.prisma`, then run `npx prisma migrate dev` in `backend` |
| API routes | `backend/src/routes/`, registered in `backend/src/app.ts` |
| Pages | `frontend/src/pages/`, with routes in `frontend/src/App.tsx` |

In the frontend, call the API with a relative path such as `fetch('/api/health')`. Vite forwards `/api` to the backend.

After the first models are added, remove `--allow-no-models` from the scripts in `backend/package.json`.

## Problems

| Problem | Fix |
|---|---|
| Health check shows `"database":"down"` | Run `npm run db:start` in `backend` and keep that window open |
| `DATABASE_URL: missing` | Copy `backend\.env.example` to `backend\.env` |
| Port 4000 or 5173 is already in use | Close the other program that is using it |
