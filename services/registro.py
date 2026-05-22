from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from datetime import datetime, date
from typing import Optional

from models.registro import Registro

# --- Data endpoints for listing / searching ---

def get_registros(
    db: Session, 
    fecha_inicio: Optional[datetime] = None, 
    fecha_fin: Optional[datetime] = None, 
    detector_id: Optional[int] = None, 
    skip: int = 0, 
    limit: int = 100
):
    query = db.query(Registro)
    
    if fecha_inicio:
        query = query.filter(Registro.fecha >= fecha_inicio)
    if fecha_fin:
        query = query.filter(Registro.fecha <= fecha_fin)
    if detector_id:
        query = query.filter(Registro.detector == detector_id)
        
    # By default, order by newest first so it's useful without filters
    return query.order_by(desc(Registro.fecha)).offset(skip).limit(limit).all()

# --- Aggregation Endpoints for Dashboard ---

def get_resumen(db: Session, fecha_inicio: Optional[datetime] = None, fecha_fin: Optional[datetime] = None):
    query = db.query(func.count(Registro.id))
    
    if fecha_inicio:
        query = query.filter(Registro.fecha >= fecha_inicio)
    if fecha_fin:
        query = query.filter(Registro.fecha <= fecha_fin)
        
    count = query.scalar() or 0
    return {"total_hoy": count}

def get_conteo_por_tipo(db: Session, limit: int = 10, fecha_inicio: Optional[datetime] = None, fecha_fin: Optional[datetime] = None):
    query = db.query(Registro.tipo, func.count(Registro.id).label('cantidad'))
    if fecha_inicio:
        query = query.filter(Registro.fecha >= fecha_inicio)
    if fecha_fin:
        query = query.filter(Registro.fecha <= fecha_fin)
    
    resultados = query.group_by(Registro.tipo).order_by(desc('cantidad')).limit(limit).all()
    
    return [{"tipo": str(r.tipo), "cantidad": r.cantidad} for r in resultados]

def get_conteo_por_detector(db: Session, limit: int = 10, fecha_inicio: Optional[datetime] = None, fecha_fin: Optional[datetime] = None):
    query = db.query(Registro.detector, func.count(Registro.id).label('cantidad'))
    if fecha_inicio:
        query = query.filter(Registro.fecha >= fecha_inicio)
    if fecha_fin:
        query = query.filter(Registro.fecha <= fecha_fin)
        
    resultados = query.group_by(Registro.detector).order_by(desc('cantidad')).limit(limit).all()
    
    return [{"detector": r.detector, "cantidad": r.cantidad} for r in resultados]

def get_flujo_historico(db: Session, dias: int = 7):
    # Depending on the DB driver, date truncation might vary. For Postgres: func.date_trunc
    # For a simpler approach assuming func.date works in cross-db standard for daily:
    resultados = db.query(
        func.date(Registro.fecha).label('dia'),
        func.count(Registro.id).label('cantidad')
    ).group_by(func.date(Registro.fecha)).order_by(desc('dia')).limit(dias).all()
    
    return [{"fecha": str(r.dia), "cantidad": r.cantidad} for r in resultados]
