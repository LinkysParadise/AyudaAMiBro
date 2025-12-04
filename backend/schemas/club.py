from typing import Optional
from sqlmodel import SQLModel


class ClubBase(SQLModel):
    nombre: str
    ciudad: str
    descripcion: Optional[str] = None
    logo_url: Optional[str] = None
    activo: bool = True
