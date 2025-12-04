from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from models import Entrenador, EntrenadorRead, EntrenadorBase, Club
from db import get_session
from auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/trainers", tags=["Trainers"])


@router.post("/{club_id}", response_model=EntrenadorRead, status_code=status.HTTP_201_CREATED)
async def create_trainer(
    club_id: int,
    trainer: EntrenadorBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Crear un nuevo entrenador en un club"""
    # Verificar que el club pertenece al usuario
    club = session.get(Club, club_id)
    if not club or club.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    db_trainer = Entrenador(
        **trainer.dict(),
        club_id=club_id,
        usuario_id=current_user["user_id"],
    )
    session.add(db_trainer)
    session.commit()
    session.refresh(db_trainer)
    return db_trainer


@router.get("/{club_id}", response_model=list[EntrenadorRead])
async def list_trainers(
    club_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    skip: int = 0,
    limit: int = 10,
):
    """Listar entrenadores de un club"""
    club = session.get(Club, club_id)
    if not club or club.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    statement = (
        select(Entrenador)
        .where(Entrenador.club_id == club_id)
        .where(Entrenador.activo == True)
        .offset(skip)
        .limit(limit)
    )
    trainers = session.exec(statement).all()
    return trainers


@router.get("/{trainer_id}/detail", response_model=EntrenadorRead)
async def get_trainer(
    trainer_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Obtener detalles de un entrenador"""
    trainer = session.get(Entrenador, trainer_id)
    if not trainer or trainer.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Trainer not found")
    return trainer


@router.patch("/{trainer_id}", response_model=EntrenadorRead)
async def update_trainer(
    trainer_id: int,
    trainer_update: EntrenadorBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Actualizar un entrenador"""
    trainer = session.get(Entrenador, trainer_id)
    if not trainer or trainer.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Trainer not found")

    for key, value in trainer_update.dict(exclude_unset=True).items():
        setattr(trainer, key, value)

    session.add(trainer)
    session.commit()
    session.refresh(trainer)
    return trainer


@router.delete("/{trainer_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_trainer(
    trainer_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Eliminar (soft delete) un entrenador"""
    trainer = session.get(Entrenador, trainer_id)
    if not trainer or trainer.usuario_id != current_user["user_id"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Trainer not found")

    trainer.activo = False
    session.add(trainer)
    session.commit()
