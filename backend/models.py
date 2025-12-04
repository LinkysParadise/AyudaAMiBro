from datetime import datetime
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship
from uuid import UUID


class ClubBase(SQLModel):
    nombre: str
    ciudad: str
    descripcion: Optional[str] = None
    logo_url: Optional[str] = None
    activo: bool = True


class Club(ClubBase, table=True):
    __tablename__ = "clubs"

    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: str = Field(foreign_key="usuarios.id")
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)
    fecha_actualizacion: datetime = Field(default_factory=datetime.utcnow)

    usuario: "Usuario" = Relationship(back_populates="clubs")
    entrenadores: List["Entrenador"] = Relationship(back_populates="club")
    jugadores: List["Jugador"] = Relationship(back_populates="club")
    entrenamientos: List["Entrenamiento"] = Relationship(back_populates="club")


class ClubRead(ClubBase):
    id: int
    usuario_id: str
    fecha_creacion: datetime
    fecha_actualizacion: datetime


class EntrenadorBase(SQLModel):
    nombre: str
    email: str
    experiencia: int
    especialidad: str
    telefono: Optional[str] = None
    activo: bool = True


class Entrenador(EntrenadorBase, table=True):
    __tablename__ = "entrenadores"

    id: Optional[int] = Field(default=None, primary_key=True)
    club_id: int = Field(foreign_key="clubs.id")
    usuario_id: str = Field(foreign_key="usuarios.id")
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)

    club: Club = Relationship(back_populates="entrenadores")
    usuario: "Usuario" = Relationship(back_populates="entrenadores")
    entrenamientos: List["Entrenamiento"] = Relationship(back_populates="entrenador")
    progreso: List["ProgresoJugador"] = Relationship(back_populates="entrenador")


class EntrenadorRead(EntrenadorBase):
    id: int
    club_id: int
    usuario_id: str
    fecha_creacion: datetime


class JugadorBase(SQLModel):
    nombre: str
    edad: int
    posicion: str
    nivel: str
    deficiencias: Optional[str] = None
    activo: bool = True


class Jugador(JugadorBase, table=True):
    __tablename__ = "jugadores"

    id: Optional[int] = Field(default=None, primary_key=True)
    club_id: int = Field(foreign_key="clubs.id")
    usuario_id: Optional[str] = Field(foreign_key="usuarios.id")
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)

    club: Club = Relationship(back_populates="jugadores")
    usuario: Optional["Usuario"] = Relationship(back_populates="jugadores")
    entrenamientos: List["Entrenamiento"] = Relationship(back_populates="jugador")
    progreso: List["ProgresoJugador"] = Relationship(back_populates="jugador")


class JugadorRead(JugadorBase):
    id: int
    club_id: int
    usuario_id: Optional[str] = None
    fecha_creacion: datetime


class EntrenamientoBase(SQLModel):
    titulo: str
    descripcion: Optional[str] = None
    duracion_minutos: int
    fecha: datetime
    enfoque: str


class Entrenamiento(EntrenamientoBase, table=True):
    __tablename__ = "entrenamientos"

    id: Optional[int] = Field(default=None, primary_key=True)
    club_id: int = Field(foreign_key="clubs.id")
    entrenador_id: int = Field(foreign_key="entrenadores.id")
    jugador_id: int = Field(foreign_key="jugadores.id")
    completado: bool = False
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)

    club: Club = Relationship(back_populates="entrenamientos")
    entrenador: "Entrenador" = Relationship(back_populates="entrenamientos")
    jugador: Jugador = Relationship(back_populates="entrenamientos")


class EntrenamientoRead(EntrenamientoBase):
    id: int
    club_id: int
    entrenador_id: int
    jugador_id: int
    completado: bool
    fecha_creacion: datetime


class ProgresoJugadorBase(SQLModel):
    mejorias: str
    porcentaje: int
    fecha_evaluacion: datetime
    observaciones: Optional[str] = None


class ProgresoJugador(ProgresoJugadorBase, table=True):
    __tablename__ = "progreso_jugadores"

    id: Optional[int] = Field(default=None, primary_key=True)
    jugador_id: int = Field(foreign_key="jugadores.id")
    entrenador_id: int = Field(foreign_key="entrenadores.id")
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)

    jugador: Jugador = Relationship(back_populates="progreso")
    entrenador: "Entrenador" = Relationship(back_populates="progreso")


class ProgresoJugadorRead(ProgresoJugadorBase):
    id: int
    jugador_id: int
    entrenador_id: int
    fecha_creacion: datetime


class UsuarioBase(SQLModel):
    email: str = Field(sa_column_kwargs={"unique": True})
    nombre: str
    rol: str = "usuario"


class Usuario(UsuarioBase, table=True):
    __tablename__ = "usuarios"

    id: str = Field(primary_key=True)
    fecha_creacion: datetime = Field(default_factory=datetime.utcnow)

    clubs: List[Club] = Relationship(back_populates="usuario")
    entrenadores: List[Entrenador] = Relationship(back_populates="usuario")
    jugadores: List[Jugador] = Relationship(back_populates="usuario")


class UsuarioRead(UsuarioBase):
    id: str
    fecha_creacion: datetime
