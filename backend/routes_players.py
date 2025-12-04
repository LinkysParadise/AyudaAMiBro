from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from models import Jugador, JugadorRead, JugadorBase, Club, ProgresoJugador, ProgresoJugadorRead, ProgresoJugadorBase, Entrenador
from db import get_session
from auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/players", tags=["Players"])


@router.post("/{club_id}", response_model=JugadorRead, status_code=status.HTTP_201_CREATED)
async def create_player(
    club_id: int,
    player: JugadorBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Crear un nuevo jugador en un club"""
    club = session.get(Club, club_id)
    if not club:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    db_player = Jugador(**player.dict(), club_id=club_id, usuario_id="system-user")
    session.add(db_player)
    session.commit()
    session.refresh(db_player)
    return db_player


@router.get("/{club_id}", response_model=list[JugadorRead])
async def list_players(
    club_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    skip: int = 0,
    limit: int = 10,
):
    """Listar jugadores de un club"""
    club = session.get(Club, club_id)
    if not club:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Club not found")

    statement = (
        select(Jugador)
        .where(Jugador.club_id == club_id)
        .where(Jugador.activo == True)
        .offset(skip)
        .limit(limit)
    )
    players = session.exec(statement).all()
    return players


@router.get("/{player_id}/detail", response_model=JugadorRead)
async def get_player(
    player_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Obtener detalles de un jugador"""
    player = session.get(Jugador, player_id)
    if not player:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Player not found")

    return player


@router.patch("/{player_id}", response_model=JugadorRead)
async def update_player(
    player_id: int,
    player_update: JugadorBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Actualizar un jugador"""
    player = session.get(Jugador, player_id)
    if not player:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Player not found")

    for key, value in player_update.dict(exclude_unset=True).items():
        setattr(player, key, value)

    session.add(player)
    session.commit()
    session.refresh(player)
    return player


@router.delete("/{player_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_player(
    player_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Eliminar (soft delete) un jugador"""
    player = session.get(Jugador, player_id)
    if not player:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Player not found")

    player.activo = False
    session.add(player)
    session.commit()


@router.post("/{player_id}/progress", response_model=ProgresoJugadorRead, status_code=status.HTTP_201_CREATED)
async def create_player_progress(
    player_id: int,
    progress: ProgresoJugadorBase,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Crear registro de progreso para un jugador"""
    player = session.get(Jugador, player_id)
    if not player:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Player not found")

    # Get first trainer or use system-user
    trainer = session.exec(select(Entrenador)).first()
    if not trainer:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Trainer not found")

    db_progress = ProgresoJugador(
        **progress.dict(),
        jugador_id=player_id,
        entrenador_id=trainer.id,
    )
    session.add(db_progress)
    session.commit()
    session.refresh(db_progress)
    return db_progress


@router.get("/{player_id}/progress", response_model=list[ProgresoJugadorRead])
async def get_player_progress(
    player_id: int,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    """Obtener historial de progreso de un jugador"""
    player = session.get(Jugador, player_id)
    if not player:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Player not found")

    statement = select(ProgresoJugador).where(ProgresoJugador.jugador_id == player_id)
    progress = session.exec(statement).all()
    return progress
