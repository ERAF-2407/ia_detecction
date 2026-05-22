from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from schemas.tipo import TipoResponse
from services import tipo as tipo_service

router = APIRouter()

@router.get("/", response_model=List[TipoResponse])
def read_tipos(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    tipos = tipo_service.get_tipos(db, skip=skip, limit=limit)
    return tipos

@router.get("/{tipo_id}", response_model=TipoResponse)
def read_tipo(tipo_id: int, db: Session = Depends(get_db)):
    db_tipo = tipo_service.get_tipo(db, tipo_id=tipo_id)
    if db_tipo is None:
        raise HTTPException(status_code=404, detail="Tipo not found")
    return db_tipo
