from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ComunicationBase(BaseModel):
    selector: Optional[str] = None
    date: Optional[datetime] = None
    ip: Optional[str] = None
    status: Optional[str] = None
    fps: Optional[str] = None
    imagen: Optional[str] = None

class ComunicationResponse(ComunicationBase):
    id: int

    class Config:
        from_attributes = True
