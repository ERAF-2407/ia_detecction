from pydantic import BaseModel
from typing import Optional

class DetectorBase(BaseModel):
    estado: Optional[str] = None
    municipio: Optional[str] = None
    punto: Optional[str] = None
    direccion: Optional[str] = None
    estado_Municipio: Optional[str] = None
    latitud: Optional[str] = None
    longitud: Optional[str] = None
    detectores_nombre: Optional[str] = None
    tipo: Optional[str] = None
    estatus: Optional[str] = None

class DetectorResponse(DetectorBase):
    detector: int

    class Config:
        from_attributes = True
