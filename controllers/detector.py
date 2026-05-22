from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from schemas.detector import DetectorResponse
from services import detector as detector_service

router = APIRouter()

@router.get("/", response_model=List[DetectorResponse])
def read_detectores(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    detectores = detector_service.get_detectores(db, skip=skip, limit=limit)
    return detectores

@router.get("/{detector_id}", response_model=DetectorResponse)
def read_detector(detector_id: int, db: Session = Depends(get_db)):
    db_detector = detector_service.get_detector(db, detector_id=detector_id)
    if db_detector is None:
        raise HTTPException(status_code=404, detail="Detector not found")
    return db_detector
