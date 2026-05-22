from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from database import get_db
from schemas.registro import (
    RegistroResponse, 
    DashboardResumenResponse, 
    TipoCuentaResponse, 
    DetectorCuentaResponse,
    FlujoHistoricoResponse
)
from services import registro as registro_service

router = APIRouter()

@router.get("/dashboard/resumen", response_model=DashboardResumenResponse)
def get_resumen_dashboard(
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    db: Session = Depends(get_db)
):
    """Devuelve la cantidad total de vehículos para un rango o para hoy si no se especifica."""
    return registro_service.get_resumen(db, fecha_inicio=fecha_inicio, fecha_fin=fecha_fin)

@router.get("/dashboard/por-tipo", response_model=List[TipoCuentaResponse])
def get_distribucion_tipos(
    limit: int = 10, 
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    db: Session = Depends(get_db)
):
    """Devuelve la cantidad de vehículos agrupados por tipo."""
    return registro_service.get_conteo_por_tipo(db, limit=limit, fecha_inicio=fecha_inicio, fecha_fin=fecha_fin)

@router.get("/dashboard/por-detector", response_model=List[DetectorCuentaResponse])
def get_distribucion_detectores(
    limit: int = 10, 
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    db: Session = Depends(get_db)
):
    """Devuelve la cantidad de vehículos agrupados por detector."""
    return registro_service.get_conteo_por_detector(db, limit=limit, fecha_inicio=fecha_inicio, fecha_fin=fecha_fin)

@router.get("/dashboard/flujo-historico", response_model=List[FlujoHistoricoResponse])
def get_flujo(dias: int = 7, db: Session = Depends(get_db)):
    """Devuelve el flujo de vehículos agrupado por día para gráficos de línea o barras."""
    return registro_service.get_flujo_historico(db, dias=dias)

@router.get("/", response_model=List[RegistroResponse])
def read_registros(
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    detector_id: Optional[int] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    """
    Obtiene registros crudos. Útil para una tabla de datos.
    Se recomienda usar los filtros `fecha_inicio` y `fecha_fin` para no buscar en toda la tabla.
    """
    return registro_service.get_registros(
        db=db, 
        fecha_inicio=fecha_inicio, 
        fecha_fin=fecha_fin, 
        detector_id=detector_id, 
        skip=skip, 
        limit=limit
    )
