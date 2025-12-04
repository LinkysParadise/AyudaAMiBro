from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from models import Club, ClubRead, ClubBase
from db import get_session
from auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/clubs", tags=["Clubs"])


@router.post("/", response_model=ClubRead, status_code=status.HTTP_201_CREATED)
async def create_club(
    club: ClubBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Crear un nuevo club"""
    db_club = Club(**club.dict(), usuario_id=current_user["user_id"])
    session.add(db_club)
    session.commit()
    session.refresh(db_club)
    return db_club


@router.get("/", response_model=list[ClubRead])
async def list_clubs(
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    skip: int = 0,
    limit: int = 10,
):
    """Listar clubs del usuario"""
    statement = (
        select(Club)
        .where(Club.usuario_id == current_user["user_id"])
        .where(Club.activo == True)
        .offset(skip)
        .limit(limit)
    )
    clubs = session.exec(statement).all()
    return clubs


@router.get("/{club_id}", response_model=ClubRead)
async def get_club(
    club_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Obtener un club específico"""
    club = session.get(Club, club_id)
    if not club or club.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")
    return club


@router.patch("/{club_id}", response_model=ClubRead)
async def update_club(
    club_id: int,
    club_update: ClubBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Actualizar un club"""
    club = session.get(Club, club_id)
    if not club or club.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    for key, value in club_update.dict(exclude_unset=True).items():
        setattr(club, key, value)

    club.fecha_actualizacion = datetime.utcnow()
    session.add(club)
    session.commit()
    session.refresh(club)
    return club


@router.delete("/{club_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_club(
    club_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Eliminar (soft delete) un club"""
    club = session.get(Club, club_id)
    if not club or club.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    club.activo = False
    session.add(club)
    session.commit()
