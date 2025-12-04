from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from db import create_db_and_tables
from routes_auth import router as auth_router
from routes_clubs import router as clubs_router
from routes_trainers import router as trainers_router
from routes_players import router as players_router
from config import settings
from seed import seed_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    create_db_and_tables()
    print("✅ Database initialized")
    seed_database()
    yield
    # Shutdown
    print("👋 Shutting down")


app = FastAPI(
    title=settings.API_TITLE,
    version=settings.API_VERSION,
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(auth_router)
app.include_router(clubs_router)
app.include_router(trainers_router)
app.include_router(players_router)


@app.get("/")
def root():
    return {
        "message": "¡Bienvenido a VoleyClubManager API!",
        "version": settings.API_VERSION,
        "docs": "/docs",
    }


@app.get("/health")
def health_check():
    return {"status": "ok"}
