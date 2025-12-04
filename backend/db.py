from typing import Optional
from sqlmodel import create_engine, Session, SQLModel
from config import settings
import logging

logger = logging.getLogger(__name__)

# PostgreSQL connection - try real database, fall back to SQLite for development
try:
    engine = create_engine(
        settings.DATABASE_URL,
        echo=settings.ENVIRONMENT == "development",
        future=True
    )
    # Test connection
    with engine.connect() as conn:
        pass
    logger.info("Connected to PostgreSQL database")
except Exception as e:
    logger.warning(f"Could not connect to PostgreSQL: {e}")
    # Fall back to SQLite for development
    try:
        engine = create_engine(
            "sqlite:///:memory:",
            echo=settings.ENVIRONMENT == "development",
            future=True,
            connect_args={"check_same_thread": False}
        )
        logger.info("Using SQLite in-memory database for development")
    except Exception as e2:
        logger.error(f"Could not create fallback database: {e2}")
        engine = None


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
