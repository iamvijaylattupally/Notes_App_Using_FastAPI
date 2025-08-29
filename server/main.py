from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .db import init_db
from .routes_auth import router as auth_router
from .routes_notes import router as notes_router


def create_app() -> FastAPI:
    app = FastAPI(title="Notes API", version="0.1.0")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(auth_router)
    app.include_router(notes_router)

    @app.on_event("startup")
    def on_startup() -> None:
        init_db()

    return app


app = create_app()



