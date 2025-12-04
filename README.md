# VoleyClubManager

Una aplicación web completa para gestionar clubes de voleibol, entrenadores, jugadores y su progreso de entrenamientos.

## 🚀 Características

- **Gestión de Clubes**: Crea y gestiona múltiples clubes con información completa
- **Gestión de Entrenadores**: Añade entrenadores a tus clubes con especialidades
- **Gestión de Jugadores**: Registra jugadores con posición, nivel y deficiencias
- **Seguimiento de Progreso**: Registra y visualiza el progreso de cada jugador
- **Autenticación**: Sistema de autenticación seguro con Supabase
- **Diseño Responsivo**: Interfaz adaptada para móviles, tablets y desktops
- **Material-UI**: Componentes modernos con tema de gradiente azul

## 📋 Requisitos

- Node.js 16+ (Frontend)
- Python 3.9+ (Backend)
- PostgreSQL (vía Supabase)
- Cuenta de Supabase

## 🛠️ Configuración

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd VoleyClubManager
```

### 2. Backend Setup

#### 2.1 Crear ambiente virtual

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

#### 2.2 Instalar dependencias

```bash
pip install -r requirements.txt
```

#### 2.3 Configurar variables de entorno

Copiar `.env.example` a `.env` y llenar los valores:

```bash
cp .env.example .env
```

**Variables requeridas:**
- `SUPABASE_URL`: URL del proyecto Supabase
- `SUPABASE_KEY`: API Key de Supabase
- `SUPABASE_JWT_SECRET`: Secret para verificación de JWT
- `DATABASE_URL`: Connection string PostgreSQL
- `ENVIRONMENT`: `development` o `production`

Obtener estas credenciales:

1. Ir a [Supabase](https://supabase.com)
2. Crear nuevo proyecto
3. En Settings → API, copiar:
   - Project URL → `SUPABASE_URL`
   - Service Role Secret → `SUPABASE_KEY`
4. En Database → Connection pooling, copiar PostgreSQL URL → `DATABASE_URL`
5. En Auth → Settings → JWT Secret → `SUPABASE_JWT_SECRET`

#### 2.4 Ejecutar backend

```bash
uvicorn main:app --reload
```

Backend estará disponible en `http://localhost:8000`

### 3. Frontend Setup

#### 3.1 Instalar dependencias

```bash
cd ../frontend
npm install
```

#### 3.2 Crear `.env.local` (frontend)

```env
VITE_SUPABASE_URL=<tu-supabase-url>
VITE_SUPABASE_ANON_KEY=<tu-supabase-anon-key>
VITE_API_URL=http://localhost:8000
```

Para obtener `VITE_SUPABASE_ANON_KEY`:
1. En Supabase → Settings → API
2. Copiar "anon public" key

#### 3.3 Ejecutar frontend en desarrollo

```bash
npm run dev
```

Frontend estará disponible en `http://localhost:5173`

## 📱 Uso

### Autenticación

1. Acceder a `http://localhost:5173`
2. Hacer clic en "Registrarse"
3. Completar registro con email y contraseña
4. Iniciar sesión con tus credenciales

### Crear un Club

1. En la página de inicio, hacer clic en "Crear Club"
2. Llenar información del club:
   - Nombre (requerido)
   - Ciudad (requerido)
   - Descripción (opcional)
   - URL del Logo (opcional)
3. Hacer clic en "Crear Club"

### Gestionar Entrenadores

1. Hacer clic en un club para abrir su detalle
2. En la pestaña "Entrenadores", hacer clic en "Añadir Entrenador"
3. Completar:
   - Nombre
   - Especialidad
4. Hacer clic en "Crear"

### Gestionar Jugadores

1. En un club, ir a la pestaña "Jugadores"
2. Hacer clic en "Añadir Jugador"
3. Completar:
   - Nombre
   - Posición
   - Nivel (Principiante, Intermedio, Avanzado, Profesional)
4. Hacer clic en "Crear"

## 📚 Estructura del Proyecto

```
VoleyClubManager/
├── backend/
│   ├── main.py              # Punto de entrada FastAPI
│   ├── config.py            # Configuración con Pydantic
│   ├── models.py            # Modelos SQLModel
│   ├── db.py                # Conexión a base de datos
│   ├── auth.py              # Verificación JWT
│   ├── routes_clubs.py      # Endpoints de clubes
│   ├── routes_trainers.py   # Endpoints de entrenadores
│   ├── routes_players.py    # Endpoints de jugadores
│   ├── requirements.txt     # Dependencias Python
│   └── .env.example         # Variables de entorno
│
└── frontend/
    ├── src/
    │   ├── App.tsx          # Componente principal
    │   ├── main.tsx         # Punto de entrada
    │   ├── pages/           # Páginas
    │   │   ├── Home.tsx
    │   │   ├── Login.tsx
    │   │   ├── SignUp.tsx
    │   │   └── ClubDetail.tsx
    │   ├── components/      # Componentes reutilizables
    │   │   ├── Navigation.tsx
    │   │   └── LoadingSpinner.tsx
    │   ├── context/         # Context API
    │   │   └── AuthContext.tsx
    │   ├── hooks/           # Custom hooks
    │   │   └── useApi.ts
    │   └── lib/             # Utilidades
    │       ├── supabase.ts
    │       └── api.ts
    ├── package.json
    └── vite.config.ts
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/signup` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión

### Clubes
- `POST /clubs/` - Crear club
- `GET /clubs/` - Listar clubes del usuario
- `GET /clubs/{club_id}` - Obtener detalle del club
- `PATCH /clubs/{club_id}` - Actualizar club
- `DELETE /clubs/{club_id}` - Eliminar club

### Entrenadores
- `POST /clubs/{club_id}/trainers/` - Crear entrenador
- `GET /clubs/{club_id}/trainers/` - Listar entrenadores
- `GET /trainers/{trainer_id}/detail` - Obtener detalle
- `PATCH /trainers/{trainer_id}` - Actualizar entrenador
- `DELETE /trainers/{trainer_id}` - Eliminar entrenador

### Jugadores
- `POST /clubs/{club_id}/players/` - Crear jugador
- `GET /clubs/{club_id}/players/` - Listar jugadores
- `GET /players/{player_id}/detail` - Obtener detalle
- `PATCH /players/{player_id}` - Actualizar jugador
- `DELETE /players/{player_id}` - Eliminar jugador
- `POST /players/{player_id}/progress` - Registrar progreso
- `GET /players/{player_id}/progress` - Obtener historial de progreso

## 🚀 Deployment

### Desplegar en Render

#### Backend

1. Ir a [Render.com](https://render.com)
2. Conectar repositorio GitHub
3. Crear "New Web Service"
4. Configurar:
   - **Name**: `volley-club-manager-api`
   - **Runtime**: `Python 3.9`
   - **Build**: `pip install -r requirements.txt`
   - **Start**: `uvicorn main:app --host 0.0.0.0 --port 8000`
   - **Environment Variables**: Copiar desde `.env`

#### Frontend

1. En Render, crear "New Static Site"
2. Configurar:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**: Copiar vars de `.env.local`

### Variables de Entorno en Render

Para el backend, establecer:
```
SUPABASE_URL=<valor>
SUPABASE_KEY=<valor>
SUPABASE_JWT_SECRET=<valor>
DATABASE_URL=<valor>
ENVIRONMENT=production
```

## 🧪 Testing

### Backend

```bash
cd backend
pytest
```

### Frontend

```bash
cd frontend
npm test
```

## 📖 Documentación API

Una vez el backend está corriendo, la documentación interactiva está disponible en:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 🐛 Troubleshooting

### Backend no conecta a Supabase
- Verificar que `SUPABASE_URL` es correcta
- Verificar que `DATABASE_URL` está bien formada
- Comprobar que la base de datos está activa en Supabase

### Frontend no puede conectar al backend
- Verificar que backend está corriendo en `http://localhost:8000`
- Comprobar CORS settings en `main.py`
- Verificar que `VITE_API_URL` es correcto

### Errores de autenticación
- Verificar que `SUPABASE_JWT_SECRET` coincide en backend
- Comprobar que el usuario existe en Supabase Auth
- Limpiar cookies/localStorage del navegador

### Puerto en uso
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8000
kill -9 <PID>
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 📞 Soporte

Para soporte, abrir un issue en el repositorio.

---

Hecho con ❤️ para la comunidad de voleibol
