from sqlalchemy.orm import Session
from models.comunication import Comunication

def get_comunication(db: Session, comunication_id: int):
    return db.query(Comunication).filter(Comunication.id == comunication_id).first()

def get_comunications(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Comunication).offset(skip).limit(limit).all()
