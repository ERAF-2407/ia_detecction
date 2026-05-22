from sqlalchemy import Column, Integer, String
from . import Base

class Tipo(Base):
    __tablename__ = "tipos"

    id = Column(Integer, primary_key=True, index=True)
    tipo = Column(String, index=True)
    nombre = Column(String)
