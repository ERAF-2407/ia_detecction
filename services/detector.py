from sqlalchemy.orm import Session
from models.detector import Detector

def get_detector(db: Session, detector_id: int):
    return db.query(Detector).filter(Detector.detector == detector_id).first()

def get_detectores(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Detector).offset(skip).limit(limit).all()
