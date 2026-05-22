from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

# Import your models here so Base.metadata.create_all() can see them
# from .user import User
from .tipo import Tipo
from .detector import Detector
from .comunication import Comunication
from .registro import Registro
