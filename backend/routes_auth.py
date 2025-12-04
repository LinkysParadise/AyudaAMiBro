from fastapi import APIRouter, HTTPException, status, Depends
from sqlmodel import Session, select
from pydantic import BaseModel
from models import Usuario, Club, Jugador, Entrenador
from db import get_session
from auth import get_current_user
from datetime import datetime
from typing import Optional

# Pydantic models for request/response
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

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register/trainer")
async def register_trainer(
    request: TrainerRegisterRequest,
    session: Session = Depends(get_session),
):
    """Registrar un nuevo entrenador"""
    # Verificar si el usuario ya existe
    statement = select(Usuario).where(Usuario.id == request.email)
    existing_user = session.exec(statement).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El usuario ya existe",
        )
    
    # Crear todas las entidades y establecer relaciones
    new_user = Usuario(
        id=request.email,
        email=request.email,
        nombre=request.nombre,
        rol="entrenador"
    )

    new_club = Club(
        nombre=request.club_nombre,
        ciudad="",
        descripcion=f"Club de {request.nombre}",
        usuario=new_user
    )

    new_entrenador = Entrenador(
        nombre=request.nombre,
        email=request.email,
        experiencia=0,
        especialidad="Voleibol",
        club=new_club,
        usuario=new_user
    )

    session.add(new_user)
    session.add(new_club)
    session.add(new_entrenador)
    session.commit()

    session.refresh(new_user)
    session.refresh(new_club)
    session.refresh(new_entrenador)
    
    return {
        "id": new_user.id,
        "email": new_user.email,
        "nombre": new_user.nombre,
        "rol": new_user.rol,
        "club_id": new_club.id,
        "club_nombre": new_club.nombre,
        "mensaje": "Entrenador registrado exitosamente"
    }


@router.post("/register/athlete")
async def register_athlete(
    request: AthleteRegisterRequest,
    session: Session = Depends(get_session),
):
    """Registrar un nuevo deportista en un club"""
    # Verificar si el club existe
    statement = select(Club).where(Club.id == request.club_id)
    club = session.exec(statement).first()
    if not club:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El club no existe",
        )
    
    # Verificar si el usuario ya existe
    statement = select(Usuario).where(Usuario.id == request.email)
    existing_user = session.exec(statement).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El usuario ya existe",
        )
    
    # Crear nuevo usuario y jugador con relaciones
    club_obj = session.get(Club, request.club_id)
    if not club_obj:
        raise HTTPException(status_code=404, detail="Club not found")

    new_user = Usuario(
        id=request.email,
        email=request.email,
        nombre=request.nombre,
        rol="deportista"
    )

    new_athlete = Jugador(
        nombre=request.nombre,
        edad=0,
        posicion="",
        nivel="principiante",
        club=club_obj,
        usuario=new_user
    )

    session.add(new_user)
    session.add(new_athlete)
    session.commit()

    session.refresh(new_user)
    session.refresh(new_athlete)
    
    return {
        "id": new_user.id,
        "email": new_user.email,
        "nombre": new_user.nombre,
        "rol": new_user.rol,
        "club_id": request.club_id,
        "mensaje": "Deportista registrado exitosamente"
    }


@router.post("/login")
async def login(
    request: LoginRequest,
    session: Session = Depends(get_session),
):
    """Login para cualquier usuario"""
    statement = select(Usuario).where(Usuario.id == request.email)
    user = session.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas",
        )
    
    return {
        "id": user.id,
        "email": user.email,
        "nombre": user.nombre,
        "rol": user.rol,
        "token": f"mock-token-{user.id}",
    }


@router.get("/me")
async def get_current_user_info(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    """Obtener información del usuario actual"""
    statement = select(Usuario).where(Usuario.id == current_user["user_id"])
    user = session.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario no encontrado",
        )
    
    response = {
        "id": user.id,
        "email": user.email,
        "nombre": user.nombre,
        "rol": user.rol,
    }
    
    # Si es entrenador, incluir sus clubes
    if user.rol == "entrenador":
        response["clubs"] = [
            {"id": club.id, "nombre": club.nombre} 
            for club in user.clubs
        ]
    
    # Si es deportista, incluir su club y entrenamientos
    if user.rol == "deportista":
        if user.jugadores:
            jugador = user.jugadores[0]
            response["club_id"] = jugador.club_id
            response["club_nombre"] = jugador.club.nombre
    
    return response
