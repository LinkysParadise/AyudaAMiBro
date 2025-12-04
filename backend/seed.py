"""
Script para cargar datos iniciales en la base de datos
"""
from sqlmodel import Session, create_engine, SQLModel
from models import Usuario, Club, Entrenador, Jugador, Entrenamiento
from db import get_engine
from datetime import datetime

def seed_database():
    """Cargar datos iniciales en la base de datos"""
    engine = get_engine()
    
    # Crear todas las tablas
    SQLModel.metadata.create_all(engine)
    
    with Session(engine) as session:
        # Always create dev user (won't duplicate due to primary key)
        try:
            dev_user = Usuario(
                id="system-user",
                email="system@example.com",
                nombre="System User",
                rol="admin",
            )
            session.add(dev_user)
            session.commit()
            print("✅ Dev user created or already exists")
        except Exception as e:
            print(f"⚠️ Dev user already exists: {e}")
            session.rollback()
        
        # Verificar si ya existen datos
        existing_users = session.query(Usuario).count()
        if existing_users > 1:  # More than just dev user
            print("✅ Base de datos ya contiene datos. Saltando seed.")
            return
        
        print("🌱 Iniciando carga de datos...")
        
        # Crear usuarios entrenadores
        trainer1 = Usuario(
            id="trainer1@test.com",
            email="trainer1@test.com",
            nombre="Carlos López",
            rol="entrenador",
        )
        trainer2 = Usuario(
            id="trainer2@test.com",
            email="trainer2@test.com",
            nombre="María García",
            rol="entrenador",
        )
        session.add(trainer1)
        session.add(trainer2)
        session.flush()
        
        # Crear clubs
        club1 = Club(
            nombre="Voleibol Unidos",
            ciudad="Madrid",
            descripcion="Club de voleibol profesional en Madrid",
            usuario_id=trainer1.id,
            logo_url="https://via.placeholder.com/200?text=Voleibol+Unidos",
        )
        club2 = Club(
            nombre="Deportes Campeones",
            ciudad="Barcelona",
            descripcion="Club de voleibol en Barcelona",
            usuario_id=trainer2.id,
            logo_url="https://via.placeholder.com/200?text=Deportes+Campeones",
        )
        session.add(club1)
        session.add(club2)
        session.flush()
        
        # Crear entrenadores
        entrenador1 = Entrenador(
            nombre="Carlos López",
            email="trainer1@test.com",
            experiencia=10,
            especialidad="Voleibol",
            telefono="+34612345678",
            club_id=club1.id,
            usuario_id=trainer1.id,
        )
        entrenador2 = Entrenador(
            nombre="María García",
            email="trainer2@test.com",
            experiencia=8,
            especialidad="Voleibol",
            telefono="+34687654321",
            club_id=club2.id,
            usuario_id=trainer2.id,
        )
        session.add(entrenador1)
        session.add(entrenador2)
        session.flush()
        
        # Crear usuarios deportistas
        athlete1 = Usuario(
            id="athlete1@test.com",
            email="athlete1@test.com",
            nombre="Juan Martín",
            rol="deportista",
        )
        athlete2 = Usuario(
            id="athlete2@test.com",
            email="athlete2@test.com",
            nombre="Pedro Sánchez",
            rol="deportista",
        )
        athlete3 = Usuario(
            id="athlete3@test.com",
            email="athlete3@test.com",
            nombre="Ana Rodríguez",
            rol="deportista",
        )
        session.add(athlete1)
        session.add(athlete2)
        session.add(athlete3)
        session.flush()
        
        # Crear jugadores
        jugador1 = Jugador(
            nombre="Juan Martín",
            edad=22,
            posicion="Líbero",
            nivel="intermedio",
            club_id=club1.id,
            usuario_id=athlete1.id,
        )
        jugador2 = Jugador(
            nombre="Pedro Sánchez",
            edad=25,
            posicion="Opuesto",
            nivel="avanzado",
            club_id=club1.id,
            usuario_id=athlete2.id,
        )
        jugador3 = Jugador(
            nombre="Ana Rodríguez",
            edad=21,
            posicion="Central",
            nivel="intermedio",
            club_id=club2.id,
            usuario_id=athlete3.id,
        )
        session.add(jugador1)
        session.add(jugador2)
        session.add(jugador3)
        session.flush()
        
        # Crear entrenamientos
        entrenamiento1 = Entrenamiento(
            titulo="Entrenamiento básico",
            descripcion="Sesión de calentamiento y técnica básica",
            duracion_minutos=90,
            fecha=datetime.now(),
            enfoque="Técnica",
            club_id=club1.id,
            entrenador_id=entrenador1.id,
            jugador_id=jugador1.id,
        )
        entrenamiento2 = Entrenamiento(
            titulo="Ataque y defensa",
            descripcion="Trabajo en movimientos ofensivos y defensivos",
            duracion_minutos=120,
            fecha=datetime.now(),
            enfoque="Táctica",
            club_id=club1.id,
            entrenador_id=entrenador1.id,
            jugador_id=jugador2.id,
        )
        entrenamiento3 = Entrenamiento(
            titulo="Preparación física",
            descripcion="Ejercicios de resistencia y fuerza",
            duracion_minutos=60,
            fecha=datetime.now(),
            enfoque="Física",
            club_id=club2.id,
            entrenador_id=entrenador2.id,
            jugador_id=jugador3.id,
        )
        session.add(entrenamiento1)
        session.add(entrenamiento2)
        session.add(entrenamiento3)
        
        session.commit()
        print("✅ Datos cargados exitosamente")
        print(f"   - 2 Entrenadores (Usuarios)")
        print(f"   - 2 Clubs")
        print(f"   - 3 Deportistas (Usuarios)")
        print(f"   - 3 Jugadores")
        print(f"   - 3 Entrenamientos")

if __name__ == "__main__":
    seed_database()
