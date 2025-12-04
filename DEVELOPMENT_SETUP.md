# Guía de Configuración para Desarrollo

Sigue estos pasos para configurar el proyecto VoleyClubManager en tu máquina local.

## 🖥️ Requisitos del Sistema

- **Node.js**: v16+ (verifica con `node -v`)
- **npm**: v8+ (verifica con `npm -v`)
- **Python**: v3.9+ (verifica con `python --version`)
- **pip**: v21+ (verifica con `pip --version`)
- **Git**: (verifica con `git --version`)

## 📥 Instalación Inicial

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/VoleyClubManager.git
cd VoleyClubManager
```

### 2. Configurar Backend

#### 2.1 Crear Virtual Environment

```bash
cd backend

# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python -m venv venv
source venv/bin/activate
```

#### 2.2 Instalar dependencias

```bash
pip install -r requirements.txt
```

#### 2.3 Configurar variables de entorno

Crear archivo `.env` en la carpeta `backend/`:

```bash
cp .env.example .env
```

Editar `.env` y llenar los valores (ver sección de Credenciales más abajo).

#### 2.4 Iniciar backend

```bash
uvicorn main:app --reload
```

Backend estará disponible en: `http://localhost:8000`

**Para verificar que está funcionando:**
```bash
curl http://localhost:8000/health
```

Deberías ver: `{"status":"ok"}`

### 3. Configurar Frontend

#### 3.1 Instalar dependencias

```bash
cd ../frontend
npm install
```

#### 3.2 Configurar variables de entorno

Crear archivo `.env.local`:

```bash
cp .env.example .env.local
```

Editar `.env.local` con tus credenciales de Supabase.

#### 3.3 Iniciar frontend

```bash
npm run dev
```

Frontend estará disponible en: `http://localhost:5173`

El navegador se debería abrir automáticamente.

## 🔑 Obtener Credenciales de Supabase

### Crear un proyecto en Supabase

1. Ir a [supabase.com](https://supabase.com)
2. Click en "Sign Up" o "Sign In"
3. Crear una organización (si es primera vez)
4. Click en "New Project"
5. Completar:
   - **Name**: `voley-club-development` (o el nombre que prefieras)
   - **Database Password**: Una contraseña segura (guardar en un lugar seguro)
   - **Region**: La más cercana a ti
6. Click en "Create new project"
7. Esperar ~2 minutos a que se complete

### Copiar credenciales

1. En el dashboard de Supabase, ir a **Settings** (engranaje abajo a la izquierda)
2. Click en **API** en el sidebar
3. Copiar:
   - **Project URL** → `SUPABASE_URL` (.env backend y frontend)
   - **anon public** (Key) → `VITE_SUPABASE_ANON_KEY` (.env.local frontend)
   - **service_role** (Key) → `SUPABASE_KEY` (.env backend)

4. Para JWT Secret, ir a **Settings** → **Auth** → **JWT Settings**
   - Copiar el secret → `SUPABASE_JWT_SECRET` (.env backend)

5. Para DATABASE_URL:
   - Ir a **Settings** → **Database**
   - Click en "Connection pooling"
   - Seleccionar "Connection string"
   - Copiar → `DATABASE_URL` (.env backend)

## 📁 Estructura de Carpetas

```
VoleyClubManager/
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── models.py
│   ├── db.py
│   ├── auth.py
│   ├── routes_clubs.py
│   ├── routes_trainers.py
│   ├── routes_players.py
│   ├── requirements.txt
│   ├── .env (NO pushear a git)
│   ├── .env.example
│   └── venv/ (NO pushear a git)
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Login.tsx
    │   │   ├── SignUp.tsx
    │   │   └── ClubDetail.tsx
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── lib/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    ├── vite.config.ts
    ├── .env.local (NO pushear a git)
    ├── .env.example
    └── node_modules/ (NO pushear a git)
```

## 🎯 Flujo de Desarrollo Típico

### Día 1: Primera vez ejecutando la app

```bash
# Terminal 1 - Backend
cd backend
python -m venv venv
venv\Scripts\activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
# Editar .env con tus credenciales
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm install
# Editar .env.local con tus credenciales
npm run dev
```

### Días siguientes: Continuando desarrollo

```bash
# Terminal 1 - Backend
cd backend
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 🔄 Workflows Comunes

### Crear un nuevo componente React

```bash
cd frontend/src/components
# Crear archivo NombreComponente.tsx
```

Ejemplo `components/MyButton.tsx`:
```tsx
interface MyButtonProps {
  label: string;
  onClick?: () => void;
}

export const MyButton = ({ label, onClick }: MyButtonProps) => {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  );
};
```

### Crear una nueva página

```bash
cd frontend/src/pages
# Crear archivo NombrePagina.tsx
```

Luego agregar a `App.tsx`:
```tsx
import { NombrePagina } from './pages/NombrePagina';

// En Routes:
<Route path="/nombre-pagina" element={<NombrePagina />} />
```

### Agregar un nuevo endpoint en Backend

1. Crear nuevo archivo en `backend/routes_nuevo.py`
2. Agregar router en `backend/main.py`:

```python
from .routes_nuevo import router as nuevo_router
app.include_router(nuevo_router, prefix="/nuevo", tags=["Nuevo"])
```

### Instalar nuevas dependencias

**Backend**:
```bash
cd backend
pip install nombre-paquete
pip freeze > requirements.txt
```

**Frontend**:
```bash
cd frontend
npm install nombre-paquete
```

## 🧪 Testing

### Backend - Ejecutar tests

```bash
cd backend
pytest
```

### Frontend - Ejecutar tests

```bash
cd frontend
npm test
```

### Linting - Verificar código

**Backend**:
```bash
cd backend
flake8 .
```

**Frontend**:
```bash
cd frontend
npm run lint
```

## 🐛 Debugging

### Backend - Debugging con Python

Agregar breakpoint en el código:
```python
import pdb; pdb.set_trace()
```

O usar un debugger visual en VS Code.

### Frontend - Debugging en Chrome

1. Abrir DevTools (F12)
2. Ir a Sources tab
3. Los archivos TypeScript estarán disponibles (source maps)
4. Agregar breakpoints haciendo click en el número de línea

## 📝 Logs y Errores

### Ver logs del backend

Los logs se mostrarán en la terminal donde ejecutaste `uvicorn`.

Ejemplo:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
GET /clubs/ - 200 OK
```

### Ver logs del frontend

En el DevTools de Chrome, ir a Console tab.

## 🔗 URLs Útiles

Cuando esté corriendo en desarrollo:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Swagger API Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Backend Health**: http://localhost:8000/health

## 💾 Hacer Push de Cambios

```bash
# Desde la raíz del proyecto
git add .
git commit -m "Descripción clara del cambio"
git push origin main
```

**Importante**: 
- NO incluir `.env` o `.env.local`
- NO incluir `node_modules/` o `venv/`
- Estos archivos están en `.gitignore`

## 🆘 Problemas Comunes

### Error: "Port 8000 is already in use"

```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8000
kill -9 <PID>
```

### Error: "Module not found" en Python

```bash
cd backend
pip install -r requirements.txt
```

### Error: "Cannot find module" en Node

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Error: CORS issues

1. Verificar que frontend URL está en CORS settings del backend
2. En `backend/main.py`, agregar tu frontend URL a `allow_origins`
3. Reiniciar backend

### Error: "SUPABASE_URL is not defined"

1. Verificar que `.env` (backend) tiene valores
2. Verificar que `.env.local` (frontend) tiene valores
3. Reiniciar la aplicación

## 🎓 Recursos Útiles

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [React Docs](https://react.dev)
- [Material-UI Docs](https://mui.com)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

## 📞 Support

Si tienes problemas:

1. Revisar esta guía primero
2. Chequear los logs en ambas terminales
3. Crear un issue en GitHub con:
   - Pasos para reproducir
   - Mensaje de error completo
   - Tu OS y versiones de Node/Python

---

¡Feliz desarrollo! 🚀
