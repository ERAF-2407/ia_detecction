from sqlalchemy import Column, Integer, String, Float, DateTime
from . import Base

class Comunication(Base):
    __tablename__ = "comunication"

    id = Column(Integer, primary_key=True, index=True)
    selector = Column(String)
    date = Column(DateTime)
    ip = Column(String)
    status = Column(String)
    fps = Column(String)
    imagen = Column(String)
