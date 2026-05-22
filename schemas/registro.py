from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class RegistroBase(BaseModel):
    fecha: Optional[datetime] = None
    tipo: Optional[int] = None
    placa: Optional[str] = None
    detector: Optional[int] = None
    filtro: Optional[int] = None

class RegistroResponse(RegistroBase):
    id: int

    class Config:
        from_attributes = True

# Schemas for Dashboard Aggregations

class DashboardResumenResponse(BaseModel):
    total_hoy: int
    total_historico: Optional[int] = None

class TipoCuentaResponse(BaseModel):
    tipo: str
    cantidad: int

class DetectorCuentaResponse(BaseModel):
    detector: int
    cantidad: int

class FlujoHistoricoResponse(BaseModel):
    fecha: str # Format YYYY-MM-DD or YYYY-MM-DD HH
    cantidad: int
