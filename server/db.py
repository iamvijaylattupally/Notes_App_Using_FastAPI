from contextlib import contextmanager
from typing import Iterator

from sqlmodel import SQLModel, Session, create_engine


DATABASE_URL = "sqlite:///server/notes.db"

# For SQLite in threads with FastAPI
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})


def init_db() -> None:
    SQLModel.metadata.create_all(engine)


def get_session() -> Iterator[Session]:
    with Session(engine) as session:
        yield session


