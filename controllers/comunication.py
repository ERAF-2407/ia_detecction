from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from schemas.comunication import ComunicationResponse
from services import comunication as comunication_service

router = APIRouter()

@router.get("/", response_model=List[ComunicationResponse])
def read_comunications(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    comunications = comunication_service.get_comunications(db, skip=skip, limit=limit)
    return comunications

@router.get("/{comunication_id}", response_model=ComunicationResponse)
def read_comunication(comunication_id: int, db: Session = Depends(get_db)):
    db_comunication = comunication_service.get_comunication(db, comunication_id=comunication_id)
    if db_comunication is None:
        raise HTTPException(status_code=404, detail="Comunication not found")
    return db_comunication
