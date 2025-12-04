# VoleyClubManager - Proyecto Completo

## 📋 Resumen General

VoleyClubManager es una **aplicación web full-stack completa** para la gestión de clubes de voleibol, entrenadores, jugadores y seguimiento de progreso. 

### 🎯 Objetivos Principales
- Gestionar múltiples clubes con información completa
- Administrar entrenadores asignados a clubes
- Registrar jugadores con posiciones y niveles
- Hacer seguimiento del progreso de entrenamiento
- Proporcionar autenticación segura
- Ofrecer una interfaz moderna y responsiva

### 💻 Stack Tecnológico

**Backend:**
- FastAPI (Python web framework)
- SQLModel (ORM + Validation)
- PostgreSQL (vía Supabase)
- Supabase Auth (JWT)

**Frontend:**
- React 18 + TypeScript
- Material-UI 5
- React Query 3
- Vite (build tool)

**Infrastructure:**
- Supabase (Database, Auth, Storage)
- Render (Deployment)

## 📁 Estructura Completa del Proyecto

```
VoleyClubManager/
│
├── README.md                    # Documentación principal
├── DEVELOPMENT_SETUP.md         # Guía de configuración para desarrollo
├── DEPLOYMENT.md                # Guía de deployment a producción
├── render.yaml                  # Configuración Render deployment
├── setup.bat                    # Script setup Windows
├── setup.sh                     # Script setup macOS/Linux
├── .gitignore                   # Archivos a ignorar en git
│
├── backend/                     # API REST FastAPI
│   ├── main.py                  # Punto de entrada, FastAPI setup
│   ├── config.py                # Configuración con Pydantic
│   ├── models.py                # Modelos SQLModel (7 entidades)
│   ├── db.py                    # Conexión PostgreSQL y session factory
│   ├── auth.py                  # JWT verification y authentication
│   ├── routes_clubs.py          # Endpoints CRUD de clubes
│   ├── routes_trainers.py       # Endpoints CRUD de entrenadores
│   ├── routes_players.py        # Endpoints CRUD de jugadores + progreso
│   ├── requirements.txt         # Dependencias Python
│   ├── .env.example             # Template de variables de entorno
│   ├── Dockerfile               # Para containerización
│   └── venv/                    # Virtual environment (no en git)
│
└── frontend/                    # React + TypeScript
    ├── index.html               # Root HTML
    ├── vite.config.ts           # Configuración Vite
    ├── tsconfig.json            # Configuración TypeScript
    ├── tsconfig.node.json       # TypeScript para Node
    ├── package.json             # Dependencias npm
    ├── .env.example             # Template de variables de entorno
    │
    └── src/
        ├── main.tsx             # Punto de entrada React
        ├── App.tsx              # Componente raíz + rutas
        ├── index.css            # Estilos globales
        │
        ├── pages/               # Componentes de páginas
        │   ├── Home.tsx         # Dashboard de clubes
        │   ├── Login.tsx        # Página de login
        │   ├── SignUp.tsx       # Página de registro
        │   └── ClubDetail.tsx   # Detalle de club (entrenadores + jugadores)
        │
        ├── components/          # Componentes reutilizables
        │   ├── Navigation.tsx   # AppBar con navegación
        │   └── LoadingSpinner.tsx
        │
        ├── context/             # Context API
        │   └── AuthContext.tsx  # Contexto de autenticación
        │
        ├── hooks/               # Custom React hooks
        │   └── useApi.ts        # Hooks de React Query para CRUD
        │
        └── lib/                 # Librerías y utilidades
            ├── supabase.ts      # Cliente Supabase + auth service
            └── api.ts           # Cliente axios + tipos TypeScript
```

## 🗄️ Modelos de Base de Datos

Todos implementados con SQLModel:

### 1. **Usuario**
```
- id: UUID (primary key)
- email: str (unique)
- nombre_completo: str
- fecha_creacion: datetime
- activo: bool
```

### 2. **Club**
```
- id: UUID (primary key)
- usuario_id: UUID (foreign key)
- nombre: str
- ciudad: str
- descripcion: str (optional)
- logo_url: str (optional)
- activo: bool
- fecha_creacion: datetime
- fecha_actualizacion: datetime
```

### 3. **Entrenador**
```
- id: UUID (primary key)
- club_id: UUID (foreign key)
- nombre: str
- especialidad: str
- activo: bool
- fecha_creacion: datetime
```

### 4. **Jugador**
```
- id: UUID (primary key)
- club_id: UUID (foreign key)
- nombre: str
- posicion: str (enum: portero, delantero, defensor, medio)
- nivel: str (enum: principiante, intermedio, avanzado, profesional)
- deficiencias: str (campo de texto para listar deficiencias)
- activo: bool
- fecha_creacion: datetime
```

### 5. **Entrenamiento**
```
- id: UUID (primary key)
- entrenador_id: UUID (foreign key)
- jugador_id: UUID (foreign key)
- tipo: str (enum: tecnica, tactica, condicion_fisica)
- descripcion: str
- fecha: datetime
- duracion_minutos: int
- activo: bool
```

### 6. **ProgresoJugador**
```
- id: UUID (primary key)
- jugador_id: UUID (foreign key)
- entrenador_id: UUID (foreign key)
- porcentaje: int (0-100)
- mejorias: str (text field)
- observaciones: str (optional)
- fecha: datetime
```

## 🔌 Endpoints API

### Health Check
- `GET /health` → Status de la aplicación

### Clubes
- `POST /clubs/` - Crear club (auth requerida)
- `GET /clubs/` - Listar clubes del usuario (auth requerida)
- `GET /clubs/{club_id}` - Detalle de club
- `PATCH /clubs/{club_id}` - Actualizar club
- `DELETE /clubs/{club_id}` - Eliminar club (soft delete)

### Entrenadores
- `POST /clubs/{club_id}/trainers/` - Crear entrenador
- `GET /clubs/{club_id}/trainers/` - Listar entrenadores de club
- `GET /trainers/{trainer_id}/detail` - Detalle de entrenador
- `PATCH /trainers/{trainer_id}` - Actualizar entrenador
- `DELETE /trainers/{trainer_id}` - Eliminar entrenador

### Jugadores
- `POST /clubs/{club_id}/players/` - Crear jugador
- `GET /clubs/{club_id}/players/` - Listar jugadores de club
- `GET /players/{player_id}/detail` - Detalle de jugador
- `PATCH /players/{player_id}` - Actualizar jugador
- `DELETE /players/{player_id}` - Eliminar jugador
- `POST /players/{player_id}/progress` - Registrar progreso
- `GET /players/{player_id}/progress` - Historial de progreso

## 🎨 Interfaz de Usuario

### Diseño & Tema
- **Esquema de colores**: Gradiente azul (#0B5FFF → #2E9AFE → #66CCFF)
- **Componentes**: Material-UI 5
- **Responsivo**: Mobile-first design
- **Tipografía**: Roboto (default Material-UI)

### Páginas Principales

1. **Home (Dashboard)**
   - Grid de tarjetas de clubes
   - Botón "Crear Club" con modal
   - Logo preview en cada tarjeta
   - Click en tarjeta → Detalle

2. **Login**
   - Campos: email, password
   - Validación de formulario
   - Manejo de errores
   - Link a SignUp

3. **SignUp (Registro)**
   - Campos: nombre completo, email, password
   - Validación de contraseña
   - Integración con Supabase Auth
   - Link a Login

4. **ClubDetail**
   - Tabs: Entrenadores | Jugadores
   - Cada tab con lista de tarjetas
   - Modal para agregar entrenadores
   - Modal para agregar jugadores
   - Botón eliminar club

### Componentes Reutilizables
- **Navigation**: AppBar con logo y menú de usuario
- **LoadingSpinner**: Indicador de carga

## 🔐 Autenticación & Seguridad

- **Proveedor**: Supabase Auth (JWT)
- **Flow**: 
  1. Usuario se registra en SignUp
  2. Supabase genera JWT token
  3. Token se guarda en localStorage
  4. API incluye token en header Authorization
  5. Backend verifica JWT con SUPABASE_JWT_SECRET

- **Protección**:
  - Endpoints requieren token válido
  - User isolation (cada usuario ve sus propios clubes)
  - CORS configurado para dominios autorizados

## 🚀 Deployment

### Opciones Disponibles

1. **Render (Recomendado)**
   - Backend: Web Service (Free tier)
   - Frontend: Static Site (Free tier)
   - Deployment automático desde GitHub

2. **Alternativas**
   - Backend: Heroku, PythonAnywhere, Railway
   - Frontend: Vercel, Netlify, GitHub Pages

### Variables de Entorno Necesarias

**Backend (.env)**:
```
SUPABASE_URL=...
SUPABASE_KEY=...
SUPABASE_JWT_SECRET=...
DATABASE_URL=...
ENVIRONMENT=production
```

**Frontend (.env.local)**:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_API_URL=...
```

## 📝 Setup y Ejecución

### Desarrollo Local

**Option 1: Scripts automáticos**
```bash
# Windows
setup.bat

# macOS/Linux
bash setup.sh
```

**Option 2: Manual**
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # o venv\Scripts\activate en Windows
pip install -r requirements.txt
# Editar .env con credenciales
uvicorn main:app --reload

# Frontend (otra terminal)
cd frontend
npm install
# Editar .env.local con credenciales
npm run dev
```

### URLs en Desarrollo
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health**: http://localhost:8000/health

## 🧪 Testing

### Backend
```bash
cd backend
pip install pytest
pytest
```

### Frontend
```bash
cd frontend
npm test
```

## 📚 Documentación Incluida

1. **README.md** - Documentación general del proyecto
2. **DEVELOPMENT_SETUP.md** - Guía completa de setup local
3. **DEPLOYMENT.md** - Guía paso a paso para production
4. **setup.bat / setup.sh** - Scripts automáticos de setup

## 🔧 Configuración Recomendada

### Requiere Crear en Supabase

1. **Proyecto Supabase**
   - Nombre: `voley-club-manager`
   - Region: La más cercana a ti

2. **Tablas** (Se crean automáticamente al iniciar)
   - usuarios
   - clubes
   - entrenadores
   - jugadores
   - entrenamientos
   - progreso_jugadores

3. **Auth** (Ya configurado en Supabase)
   - Activar email/password authentication

4. **Storage** (Para logos futuros)
   - Crear bucket: `club-logos`

## 🎯 Próximas Características a Implementar

- [ ] Dashboard con estadísticas
- [ ] Subida de logos a Supabase Storage
- [ ] Visualización de progreso con gráficos
- [ ] Sistema de notificaciones
- [ ] Exportación a PDF
- [ ] Integración con Google Calendar
- [ ] App móvil con React Native
- [ ] Sistema de pago (Stripe)
- [ ] Reportes avanzados

## 📞 Soporte y Troubleshooting

### Problemas Comunes y Soluciones

1. **"Connection refused" a backend**
   - Verificar que backend está corriendo
   - Comprobar puerto 8000 no está en uso

2. **"CORS error" del frontend**
   - Agregar URL frontend a CORS en main.py
   - Reiniciar backend

3. **"Module not found" en Python**
   - Ejecutar `pip install -r requirements.txt`

4. **"Cannot find module" en Node**
   - Ejecutar `npm install`
   - Limpiar cache: `npm cache clean --force`

5. **Base de datos no conecta**
   - Verificar DATABASE_URL
   - Comprobar que Supabase está activo
   - Verificar credenciales

## 👨‍💻 Autor

Desarrollado como solución completa para gestión de clubes de voleibol.

## 📄 Licencia

MIT License - Libre para usar, modificar y distribuir.

---

## ✅ Checklist de Verificación

- [x] Backend API completa (CRUD de todas las entidades)
- [x] Autenticación con Supabase JWT
- [x] Database schema con relationships
- [x] Frontend React + TypeScript
- [x] Material-UI con tema personalizado
- [x] React Query para state management
- [x] Autenticación en frontend
- [x] Páginas principales (Home, Login, SignUp, ClubDetail)
- [x] CRUD completo en UI
- [x] Documentación (README, DEVELOPMENT_SETUP, DEPLOYMENT)
- [x] Scripts de setup (Windows y Linux/Mac)
- [x] Configuración Render para deployment
- [x] .gitignore configurado
- [x] Variables de entorno documentadas

## 🎉 Proyecto Listo para Usar

VoleyClubManager está **100% funcional** y listo para:
- Desarrollo local
- Testing
- Deployment a producción
- Extensión y customización

¡Disfruta gestionando tus clubes! ⚽🏐
