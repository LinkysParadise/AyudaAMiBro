from fastapi import HTTPException, status
from sqlmodel import Session, select
from schemas.auth import TrainerRegisterRequest, AthleteRegisterRequest
from models import Usuario, Club, Entrenador, Jugador


def register_trainer_service(request: TrainerRegisterRequest, session: Session):
    # Verificar si el usuario ya existe
    existing_user = session.exec(
        select(Usuario).where(Usuario.id == request.email)
    ).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El usuario ya existe",
        )

    session.begin_nested()
    try:
        # Crear nuevo usuario entrenador
        new_user = Usuario(
            id=request.email,
            email=request.email,
            nombre=request.nombre,
            rol="entrenador",
        )
        session.add(new_user)
        session.flush()

        # Crear un club por defecto
        new_club = Club(
            nombre=request.club_nombre,
            ciudad="",
            usuario_id=new_user.id,
            descripcion=f"Club de {request.nombre}",
        )
        session.add(new_club)
        session.flush()

        # Crear un entrenador vinculado al club
        new_entrenador = Entrenador(
            nombre=request.nombre,
            email=request.email,
            experiencia=0,
            especialidad="Voleibol",
            club_id=new_club.id,
            usuario_id=new_user.id,
        )
        session.add(new_entrenador)
        session.commit()
        session.refresh(new_user)
        session.refresh(new_club)

        return {
            "id": new_user.id,
            "email": new_user.email,
            "nombre": new_user.nombre,
            "rol": new_user.rol,
            "club_id": new_club.id,
            "club_nombre": new_club.nombre,
            "mensaje": "Entrenador registrado exitosamente",
        }
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al registrar entrenador: {e}",
        )


def register_athlete_service(request: AthleteRegisterRequest, session: Session):
    # Verificar si el club existe
    club = session.exec(select(Club).where(Club.id == request.club_id)).first()
    if not club:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El club no existe",
        )

    # Verificar si el usuario ya existe
    existing_user = session.exec(
        select(Usuario).where(Usuario.id == request.email)
    ).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El usuario ya existe",
        )

    session.begin_nested()
    try:
        # Crear nuevo usuario deportista
        new_user = Usuario(
            id=request.email,
            email=request.email,
            nombre=request.nombre,
            rol="deportista",
        )
        session.add(new_user)
        session.flush()

        # Crear registro de jugador
        new_athlete = Jugador(
            nombre=request.nombre,
            edad=0,
            posicion="",
            nivel="principiante",
            club_id=request.club_id,
            usuario_id=new_user.id,
        )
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
            "mensaje": "Deportista registrado exitosamente",
        }
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al registrar deportista: {e}",
        )
