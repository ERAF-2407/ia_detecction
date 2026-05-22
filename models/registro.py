from sqlalchemy import Column, Integer, String, DateTime, Index
from . import Base

class Registro(Base):
    __tablename__ = "registros"

    id = Column(Integer, primary_key=True, index=True)
    fecha = Column(DateTime, index=True)
    tipo = Column(Integer) # The DB contains integers like 3, 6, 4
    placa = Column(String, index=True)
    detector = Column(Integer, index=True)
    filtro = Column(Integer)

# Optional: You can create a composite index if you often filter by detector + fecha, etc.
# Index('idx_detector_fecha', Registro.detector, Registro.fecha)
