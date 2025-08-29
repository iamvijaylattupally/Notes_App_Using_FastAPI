from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

from .auth import get_current_user
from .db import get_session
from .models import Note, NoteCreate, NoteRead, NoteUpdate, User


router = APIRouter(prefix="/notes", tags=["notes"])


@router.get("/", response_model=List[NoteRead])
def list_notes(
    session: Session = Depends(get_session), current_user: User = Depends(get_current_user)
) -> list[NoteRead]:
    statement = select(Note).where(Note.owner_id == current_user.id).order_by(Note.created_at.desc())
    notes = session.exec(statement).all()
    return notes


@router.post("/", response_model=NoteRead, status_code=status.HTTP_201_CREATED)
def create_note(
    note_in: NoteCreate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)
) -> NoteRead:
    note = Note(**note_in.dict(), owner_id=current_user.id)
    session.add(note)
    session.commit()
    session.refresh(note)
    return note


@router.get("/{note_id}", response_model=NoteRead)
def get_note(
    note_id: int, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)
) -> NoteRead:
    note = session.get(Note, note_id)
    if not note or note.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Note not found")
    return note


@router.patch("/{note_id}", response_model=NoteRead)
def update_note(
    note_id: int, note_update: NoteUpdate, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)
) -> NoteRead:
    note = session.get(Note, note_id)
    if not note or note.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Note not found")
    data = note_update.dict(exclude_unset=True)
    for key, value in data.items():
        setattr(note, key, value)
    note.updated_at = datetime.utcnow()
    session.add(note)
    session.commit()
    session.refresh(note)
    return note


@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(
    note_id: int, session: Session = Depends(get_session), current_user: User = Depends(get_current_user)
) -> None:
    note = session.get(Note, note_id)
    if not note or note.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Note not found")
    session.delete(note)
    session.commit()
    return None


