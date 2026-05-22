from sqlalchemy import Column, Integer, String, Float
from . import Base

class Detector(Base):
    __tablename__ = "detectores"

    detector = Column(Integer, primary_key=True, index=True)
    estado = Column(String)
    municipio = Column(String)
    punto = Column(String)
    direccion = Column(String)
    estado_Municipio = Column(String)
    latitud = Column(String) # Depending on your precision, String or Numeric/Float (Using String based on sample look but normally Float)
    longitud = Column(String) # Same as above
    detectores_nombre = Column(String)
    tipo = Column(String)
    estatus = Column(String)
