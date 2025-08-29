Notes App

Overview

Minimal full-stack Notes app with FastAPI backend (JWT auth, SQLModel + SQLite) and React (Vite + TypeScript) frontend.

Prerequisites

- Python 3.10+
- Node.js 18+ and npm
- PowerShell or terminal

Project Structure

Notes App/
  server/              FastAPI backend
  frontend/            React frontend

Backend Setup

1) Create venv and activate
   python -m venv .venv
   .venv\Scripts\activate

2) Install deps
   pip install -r server/requirements.txt

3) Run API
   uvicorn server.main:app --reload

4) Docs
   http://localhost:8000/docs

Backend Config

- Edit JWT secret in server/auth.py (SECRET_KEY) for production
- CORS currently allows all origins in server/main.py
- If form login errors, ensure python-multipart is installed (it is in requirements.txt)

Database (SQLite)

- Default DB: server/notes.db
- Tables auto-created on startup in server/db.py via SQLModel.metadata.create_all

Switch to Postgres (optional)

- Set DATABASE_URL in server/db.py (e.g. postgresql+psycopg://user:pass@localhost:5432/notes)
- pip install psycopg[binary]

Frontend Setup

1) Install deps
   cd frontend
   npm install

2) Configure API URL (optional)
   Create frontend/.env with:
   VITE_API_URL=http://localhost:8000

3) Run web
   npm run dev

4) Open app
   http://localhost:5173

Using the App

1) Signup or Login
2) Manage notes (create, edit, delete)
3) Token stored in localStorage and sent as Authorization: Bearer <token>

API Summary

- POST /auth/signup  { email, password } -> { access_token, token_type }
- POST /auth/login   form: username, password -> { access_token, token_type }
- GET /notes/        -> Note[]
- POST /notes/       { title, content } -> Note
- GET /notes/{id}    -> Note
- PATCH /notes/{id}  { title?, content? } -> Note
- DELETE /notes/{id} -> 204

Troubleshooting

- python-multipart error: pip install -r server/requirements.txt
- bcrypt build issues: pip install --upgrade pip wheel; reinstall
- Port in use: backend 8000, frontend 5173; free the port or change config
- SQLite write issues: ensure write access to server/ directory

Production Tips

- Use strong SECRET_KEY via env vars
- Limit CORS to your frontend domain
- Consider Postgres and migrations; run with a robust process manager


