from pydantic import BaseModel


class TrainerRegisterRequest(BaseModel):
    email: str
    nombre: str
    password: str
    club_nombre: str = "Mi Club"


class AthleteRegisterRequest(BaseModel):
    email: str
    nombre: str
    password: str
    club_id: int


class LoginRequest(BaseModel):
    email: str
    password: str
