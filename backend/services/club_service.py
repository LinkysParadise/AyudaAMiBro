from fastapi import HTTPException, status
from sqlmodel import Session
from schemas.club import ClubBase
from models import Club


def create_club_service(club: ClubBase, user_id: str, session: Session):
    session.begin_nested()
    try:
        db_club = Club(**club.dict(), usuario_id=user_id)
        session.add(db_club)
        session.commit()
        session.refresh(db_club)
        return db_club
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear el club: {e}",
        )
