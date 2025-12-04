# 🏗️ VoleyClubManager - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         INTERNET                             │
└─────────────────────┬───────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
   ┌────▼────────┐        ┌────────▼─────┐
   │  Browser    │        │   User/Admin  │
   │ http://     │        │  (localhost)  │
   │localhost:   │        │               │
   │   5173      │        │               │
   └────┬────────┘        └────────┬──────┘
        │                          │
        │ Requests/Responses       │
        │                          │
        ▼                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React/TypeScript)               │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    UI COMPONENTS                      │   │
│  │                                                       │   │
│  │  ┌─────────────┐  ┌────────────┐  ┌───────────────┐ │   │
│  │  │   Home      │  │   Login    │  │   SignUp      │ │   │
│  │  │  Dashboard  │  │    Form    │  │     Form      │ │   │
│  │  └─────────────┘  └────────────┘  └───────────────┘ │   │
│  │                                                       │   │
│  │  ┌─────────────────────────────────────────────────┐ │   │
│  │  │         ClubDetail Component                     │ │   │
│  │  │  ┌──────────────┐      ┌────────────────────┐   │ │   │
│  │  │  │ Trainers Tab │      │  Players Tab       │   │ │   │
│  │  │  └──────────────┘      └────────────────────┘   │ │   │
│  │  └─────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                            │                                  │
│                            │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              STATE MANAGEMENT                        │   │
│  │                                                       │   │
│  │  ┌──────────────────┐      ┌────────────────────┐   │   │
│  │  │  AuthContext     │      │  React Query       │   │   │
│  │  │  - User data     │      │  - Clubs cache     │   │   │
│  │  │  - Auth token    │      │  - Trainers cache  │   │   │
│  │  │  - Login/Logout  │      │  - Players cache   │   │   │
│  │  └──────────────────┘      └────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
│                            │                                  │
│                            │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           API INTEGRATION LAYER                      │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │        Axios HTTP Client                     │   │   │
│  │  │  - Base URL: http://localhost:8000          │   │   │
│  │  │  - Authorization: Bearer {JWT}              │   │   │
│  │  │  - CORS enabled                             │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │   Custom React Query Hooks                   │   │   │
│  │  │  - useClubs()       - usePlayers()           │   │   │
│  │  │  - useCreateClub()  - useCreatePlayer()      │   │   │
│  │  │  - useTrainers()    - usePlayerProgress()    │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
│                            │                                  │
│                            │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          AUTHENTICATION LAYER                        │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │   Supabase Auth Service                      │   │   │
│  │  │  - signUp(email, password, fullName)        │   │   │
│  │  │  - signIn(email, password)                  │   │   │
│  │  │  - signOut()                                │   │   │
│  │  │  - getSession()                             │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                            │
                 HTTP/HTTPS Requests
                            │
        ┌───────────────────┴───────────────────┐
        │                                       │
   ┌────▼─────────────────────────────────────┐│
   │                                          ││
   │  BACKEND API (FastAPI)                   ││
   │  http://localhost:8000                   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │    Router: /clubs/               │   ││
   │  │  POST   /     (create)           │   ││
   │  │  GET    /     (list)             │   ││
   │  │  GET    /{id} (detail)           │   ││
   │  │  PATCH  /{id} (update)           │   ││
   │  │  DELETE /{id} (delete)           │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │ Router: /clubs/{id}/trainers/    │   ││
   │  │ POST GET PATCH DELETE endpoints  │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │ Router: /clubs/{id}/players/     │   ││
   │  │ Full CRUD + progress endpoints   │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │    Middleware Layer              │   ││
   │  │  - CORS Handler                  │   ││
   │  │  - JWT Verification              │   ││
   │  │  - Error Handler                 │   ││
   │  │  - Logging                       │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │    Business Logic Layer          │   ││
   │  │  - Club management               │   ││
   │  │  - Trainer assignment            │   ││
   │  │  - Player tracking               │   ││
   │  │  - Progress recording            │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   │  ┌──────────────────────────────────┐   ││
   │  │    Data Access Layer (SQLModel) │   ││
   │  │  - Club queries                  │   ││
   │  │  - Trainer queries               │   ││
   │  │  - Player queries                │   ││
   │  │  - Progress queries              │   ││
   │  └──────────────────────────────────┘   ││
   │                                          ││
   └─────────────────────────────────────────┘│
        ┌──────────────────────────────────────┘
        │
        │ SQL Queries
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│                  DATABASE LAYER                              │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │            SUPABASE (PostgreSQL)                       │ │
│  │                                                        │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │ │
│  │  │   usuarios   │  │    clubes    │  │entrenadores│ │ │
│  │  │              │  │              │  │            │  │ │
│  │  │ - id (UUID)  │  │ - id (UUID)  │  │ - id (UUID)│ │ │
│  │  │ - email      │  │ - nombre     │  │ - nombre   │  │ │
│  │  │ - nombre_    │  │ - ciudad     │  │ - especi-  │  │ │
│  │  │  completo    │  │ - descripcion│  │   alidad   │  │ │
│  │  │ - activo     │  │ - logo_url   │  │ - club_id  │  │ │
│  │  │              │  │ - usuario_id │  │ - activo   │  │ │
│  │  │              │  │ - activo     │  │            │  │ │
│  │  └──────────────┘  └──────────────┘  └────────────┘  │ │
│  │                                                        │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │ │
│  │  │   jugadores  │  │ entrenamientos│ │ progreso_  │  │ │
│  │  │              │  │              │  │ jugadores  │  │ │
│  │  │ - id (UUID)  │  │ - id (UUID)  │  │ - id (UUID)│ │ │
│  │  │ - nombre     │  │ - tipo       │  │ - jugador_ │  │ │
│  │  │ - posicion   │  │ - descripcion│  │   id       │  │ │
│  │  │ - nivel      │  │ - fecha      │  │ - porcen-  │  │ │
│  │  │ - deficien-  │  │ - duracion_  │  │   taje     │  │ │
│  │  │   cias       │  │   minutos    │  │ - mejorias │  │ │
│  │  │ - club_id    │  │ - entrena-   │  │ - observ-  │  │ │
│  │  │ - activo     │  │   dor_id     │  │   aciones  │  │ │
│  │  │              │  │ - activo     │  │ - fecha    │  │ │
│  │  └──────────────┘  └──────────────┘  └────────────┘  │ │
│  │                                                        │ │
│  │  Indexes: user_id, club_id, status, dates             │ │
│  │  Constraints: Foreign Keys, Unique emails             │ │
│  │  Features: Auto timestamps, Soft deletes              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
└──────────────────────────────────────────────────────────────┘
        │
        │ JWT Verification
        │ Auth & Session
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│               SUPABASE AUTH SERVICE                          │
│                                                              │
│  - User registration with email/password                   │
│  - JWT token generation                                    │
│  - Email verification                                      │
│  - Session management                                      │
│  - Password reset                                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request/Response Flow Example

### Creating a Club (User Perspective)

```
User clicks "Create Club"
        │
        ▼
Modal appears with form
        │
        ▼
User fills: name, city, description, logo_url
        │
        ▼
User clicks "Create"
        │
        ▼
Frontend validates form
        │
        ▼
POST /clubs/ {
  nombre: "Voleibol Unidos",
  ciudad: "Madrid",
  descripcion: "Club de voleibol profesional",
  logo_url: "https://..."
}
        │
        ▼
Backend receives request
        │
        ├─ Extract Authorization header → Get JWT token
        ├─ Verify JWT token
        ├─ Extract user_id from token
        │
        ▼
Business logic:
  - Create new Club object
  - Set user_id from token
  - Set activo = True
  - Add timestamps
        │
        ▼
Database:
  INSERT INTO clubes (id, nombre, ciudad, ..., usuario_id)
  VALUES (uuid(), 'Voleibol Unidos', 'Madrid', ..., user_id)
        │
        ▼
Return: {
  id: "550e8400-e29b-41d4-a716-446655440000",
  nombre: "Voleibol Unidos",
  ciudad: "Madrid",
  ...
}
        │
        ▼
Frontend receives response
        │
        ▼
React Query invalidates cache
        │
        ▼
UI updates: Club appears in grid
        │
        ▼
Modal closes
```

---

## 🔐 Authentication Flow

```
1. SIGNUP
   ┌─────────────────────────────────────┐
   │ User fills signup form              │
   │ - Email: user@example.com           │
   │ - Password: *****                   │
   │ - Name: John Doe                    │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend calls authService.signUp() │
   │ (calls Supabase Auth API)           │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Supabase creates user               │
   │ - Generates JWT token               │
   │ - Creates auth record               │
   │ - Sends verification email          │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend stores token in localStorage
   │ Frontend redirects to home           │
   └─────────────────────────────────────┘

2. LOGIN
   ┌─────────────────────────────────────┐
   │ User fills login form               │
   │ - Email: user@example.com           │
   │ - Password: *****                   │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend calls authService.signIn() │
   │ (calls Supabase Auth API)           │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Supabase verifies credentials       │
   │ - Matches email and password        │
   │ - Generates new JWT token           │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend stores token               │
   │ AuthContext updates user state      │
   │ Redirects to home                   │
   └─────────────────────────────────────┘

3. API REQUEST WITH AUTH
   ┌─────────────────────────────────────┐
   │ User clicks "Get my clubs"          │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend axios client               │
   │ - Reads token from localStorage     │
   │ - Adds Authorization header         │
   │ - Bearer {token}                    │
   └─────────────────────────────────────┘
              │
              ▼
   GET /clubs/ HTTP/1.1
   Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Backend receives request            │
   │ - Extracts token from header        │
   │ - Verifies token signature          │
   │ - Checks expiration                 │
   │ - Extracts user_id                  │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Database query                      │
   │ SELECT * FROM clubes                │
   │ WHERE usuario_id = {extracted_id}   │
   │ AND activo = true                   │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Return results to frontend          │
   │ Frontend displays clubs             │
   └─────────────────────────────────────┘

4. LOGOUT
   ┌─────────────────────────────────────┐
   │ User clicks logout                  │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend calls authService.signOut()│
   │ (calls Supabase Auth API)           │
   └─────────────────────────────────────┘
              │
              ▼
   ┌─────────────────────────────────────┐
   │ Frontend removes token from storage │
   │ AuthContext clears user             │
   │ Redirects to login                  │
   └─────────────────────────────────────┘
```

---

## 📊 Data Relationships

```
┌─────────────┐
│   Usuario   │◄──────────────────┐
│             │                   │
│ id (PK)     │                   │
│ email       │                   │
│ nombre_full │                   │
│ activo      │                   │
└──────┬──────┘                   │
       │ 1:N                      │
       │ (owns)                   │ 1:1
       │                          │ (created by)
       ▼                          │
  ┌─────────────┐                │
  │   Clubes    │────────────────┘
  │             │
  │ id (PK)     │
  │ nombre      │
  │ ciudad      │
  │ usuario_id  │◄──── FK
  │ logo_url    │
  │ activo      │
  └──────┬──────┘
         │ 1:N
         │
    ┌────┴──────────────┐
    │                   │
    ▼                   ▼
┌───────────────┐   ┌──────────────┐
│ Entrenadores  │   │  Jugadores   │
│               │   │              │
│ id (PK)       │   │ id (PK)      │
│ nombre        │   │ nombre       │
│ especialidad  │   │ posicion     │
│ club_id (FK)  │   │ nivel        │
│ activo        │   │ club_id (FK) │
└────┬──────────┘   └──────┬───────┘
     │                     │
     │ 1:N                 │ 1:N
     │                     │
     └──────────┬──────────┘
                │
                ▼
        ┌────────────────────┐
        │ Entrenamientos     │
        │                    │
        │ id (PK)            │
        │ tipo               │
        │ descripcion        │
        │ fecha              │
        │ entrenador_id (FK) │
        │ jugador_id (FK)    │
        │ duracion_minutos   │
        │ activo             │
        └────────┬───────────┘
                 │ 1:N
                 │
                 ▼
        ┌──────────────────────┐
        │ ProgresoJugadores    │
        │                      │
        │ id (PK)              │
        │ jugador_id (FK)      │
        │ entrenador_id (FK)   │
        │ porcentaje (0-100)   │
        │ mejorias             │
        │ observaciones        │
        │ fecha                │
        └──────────────────────┘
```

---

## 🚀 Deployment Architecture

```
GitHub Repository
        │
        ├─ backend/          ◄─────┐
        ├─ frontend/         ◄──┐  │
        └─ ...               ◄──┼──┤
                                │  │ Git Push Trigger
                                │  │
                ┌───────────────┘  │
                │                  │
                ▼                  ▼
          ┌──────────────┐   ┌────────────────┐
          │ Render Web   │   │ Render Static  │
          │ Service      │   │ Site           │
          │              │   │                │
          │ Backend API  │   │ Frontend       │
          │ Port: 8000   │   │ Port: 3000     │
          │ https://...  │   │ https://...    │
          │              │   │                │
          └────┬─────────┘   └────────┬───────┘
               │                      │
               │ Requests            │
               │                      │
               └──────┬───────────────┘
                      │
                      ▼
               ┌──────────────────┐
               │  Supabase Cloud  │
               │                  │
               │ - PostgreSQL DB  │
               │ - Auth Service   │
               │ - Storage        │
               │                  │
               └──────────────────┘
```

---

## 🔧 Tech Stack Summary

```
┌─────────────────────────────────────────┐
│          FRONTEND STACK                 │
├─────────────────────────────────────────┤
│ - React 18.2.0                          │
│ - TypeScript 5.2.2                      │
│ - Vite 5.0.8 (Build tool)              │
│ - Material-UI 5.14.14                   │
│ - React Router DOM 6.20.1               │
│ - React Query 3.39.3                    │
│ - Axios 1.6.0                           │
│ - Supabase JS Client 2.38.9             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          BACKEND STACK                  │
├─────────────────────────────────────────┤
│ - FastAPI 0.117.1                       │
│ - Uvicorn 0.24.0 (ASGI server)         │
│ - SQLModel 0.0.25 (ORM)                │
│ - Pydantic 2.4.2 (Validation)          │
│ - python-jose 3.3.0 (JWT)              │
│ - Supabase 2.3.0 (Backend as Service)  │
│ - psycopg2-binary 2.9.9 (DB driver)    │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│       INFRASTRUCTURE STACK              │
├─────────────────────────────────────────┤
│ - Supabase (Database, Auth, Storage)   │
│ - PostgreSQL 14+ (Database)            │
│ - JWT (Authentication)                  │
│ - Render (Deployment)                   │
│ - Docker (Containerization)             │
│ - GitHub (Version Control)              │
└─────────────────────────────────────────┘
```

---

## 📈 Performance Characteristics

```
Frontend Performance:
- Initial Load: < 3s (Vite optimized)
- React Query Caching: Instant
- Material-UI Bundle: ~200KB (gzipped)
- API Response: < 100ms (local)

Backend Performance:
- API Response Time: < 50ms (average)
- Concurrent Users: 10,000+ (Render)
- Database Queries: < 10ms
- Connection Pool: 20 (Supabase)

Database:
- Indexes: user_id, club_id, created_at
- Query Optimization: Soft-delete pattern
- Replication: Supabase managed
- Backup: Daily automatic
```

---

Este documento proporciona una visión completa de cómo se estructura, comunica y funciona VoleyClubManager.
