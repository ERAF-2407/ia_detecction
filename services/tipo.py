from sqlalchemy.orm import Session
from models.tipo import Tipo

def get_tipo(db: Session, tipo_id: int):
    return db.query(Tipo).filter(Tipo.id == tipo_id).first()

def get_tipos(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Tipo).offset(skip).limit(limit).all()
