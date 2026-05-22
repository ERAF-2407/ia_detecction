from pydantic import BaseModel

class TipoBase(BaseModel):
    tipo: str
    nombre: str

class TipoResponse(TipoBase):
    id: int

    class Config:
        from_attributes = True
