Notes API (FastAPI)

Quickstart

1) Create venv and install

   python -m venv .venv
   .venv\\Scripts\\activate
   pip install -r server/requirements.txt

2) Run server

   uvicorn server.main:app --reload

3) Open docs

   http://localhost:8000/docs

Auth

- JWT Bearer, token from /auth/login or /auth/signup
- Use the token as "Authorize" in Swagger or "Authorization: Bearer <token>" header

Environment

- Default SQLite db at server/notes.db



