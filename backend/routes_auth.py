from fastapi import APIRouter, HTTPException, status, Depends
from sqlmodel import Session, select
from models import Usuario, Club, Jugador, Entrenador
from db import get_session
from auth import get_current_user
from datetime import datetime
from typing import Optional
from schemas.auth import (
    TrainerRegisterRequest,
    AthleteRegisterRequest,
    LoginRequest,
)

router = APIRouter(prefix="/auth", tags=["Auth"])


from services.user_service import (
    register_trainer_service,
    register_athlete_service,
)


@router.post("/register/trainer")
async def register_trainer(
    request: TrainerRegisterRequest,
    session: Session = Depends(get_session),
):
    """Registrar un nuevo entrenador"""
    return register_trainer_service(request, session)


@router.post("/register/athlete")
async def register_athlete(
    request: AthleteRegisterRequest,
    session: Session = Depends(get_session),
):
    """Registrar un nuevo deportista en un club"""
    return register_athlete_service(request, session)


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
