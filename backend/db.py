from typing import Optional
from sqlmodel import create_engine, Session, SQLModel
from config import settings
import logging

logger = logging.getLogger(__name__)

# PostgreSQL connection
engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.ENVIRONMENT == "development",
    future=True,
    pool_size=5,
    max_overflow=10,
)
logger.info(f"Database connected: {settings.DATABASE_URL.split('@')[0] if '@' in settings.DATABASE_URL else 'SQLite'}")


def create_db_and_tables():
    if engine is None:
        logger.warning("Database engine not available. Skipping table creation.")
        return
    try:
        SQLModel.metadata.create_all(engine)
        logger.info("Database tables created successfully")
    except Exception as e:
        logger.warning(f"Could not create database tables: {e}")


def get_session():
    if engine is None:
        logger.error("Database engine not available - cannot create session")
        raise RuntimeError("Database engine not initialized")
    try:
        with Session(engine) as session:
            yield session
    except Exception as e:
        logger.error(f"Error in database session: {e}")
        raise


def get_engine():
    """Retorna el engine de la base de datos"""
    if engine is None:
        raise RuntimeError("Database engine not initialized")
    return engine
