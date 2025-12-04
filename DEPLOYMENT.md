# Guía de Deployment - VoleyClubManager

Esta guía te ayudará a desplegar la aplicación VoleyClubManager en producción.

## 📋 Requisitos Previos

- Cuenta en [Supabase](https://supabase.com)
- Cuenta en [Render.com](https://render.com)
- Repositorio en GitHub (público o privado)
- Node.js y Python instalados localmente (para testing)

## 🔐 Paso 1: Configurar Supabase

### 1.1 Crear un proyecto en Supabase

1. Ir a [supabase.com](https://supabase.com) y crear cuenta
2. Click en "New Project"
3. Seleccionar organización y nombre del proyecto
4. Crear una contraseña segura para la base de datos
5. Esperar a que se complete el setup (~2 minutos)

### 1.2 Obtener credenciales

1. En el dashboard de Supabase, ir a **Settings** → **API**
2. Copiar y guardar:
   - **Project URL** → `SUPABASE_URL`
   - **Service Role Secret** (Key) → `SUPABASE_KEY`
   - **JWT Secret** → `SUPABASE_JWT_SECRET` (en Settings → Auth)

3. Para la base de datos:
   - Ir a **Settings** → **Database**
   - En **Connection Pooling**, seleccionar "Connection string"
   - Copiar → `DATABASE_URL`

### 1.3 Crear tabla de usuarios (si es necesario)

En Supabase SQL Editor, ejecutar:

```sql
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  nombre_completo TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

## 🚀 Paso 2: Desplegar Backend en Render

### 2.1 Preparar repositorio

1. Hacer fork o clonar el repositorio en GitHub
2. Asegurarse de que la carpeta `backend/` contiene:
   - `main.py`
   - `requirements.txt`
   - `Dockerfile`

### 2.2 Crear servicio en Render

1. Ir a [render.com](https://render.com) y conectar GitHub
2. Click en **+ New** → **Web Service**
3. Seleccionar el repositorio de VoleyClubManager
4. Configurar:
   - **Name**: `volley-club-manager-api`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0`
   - **Root Directory**: `backend`
   - **Plan**: Free (recomendado para inicio)

### 2.3 Agregar variables de entorno

En Render, ir a **Environment** y agregar:

```
SUPABASE_URL=<valor-de-supabase>
SUPABASE_KEY=<valor-de-supabase>
SUPABASE_JWT_SECRET=<valor-de-supabase>
DATABASE_URL=postgresql://<usuario>:<contraseña>@<host>:<puerto>/<database>
ENVIRONMENT=production
```

### 2.4 Deploy

1. Click en **Deploy**
2. Esperar a que se compile e inicie
3. Una vez completado, obtendrás una URL como: `https://volley-club-manager-api.onrender.com`
4. Guardar esta URL para el frontend

## 🎨 Paso 3: Desplegar Frontend en Render

### 3.1 Crear servicio estático

1. En Render, click en **+ New** → **Static Site**
2. Seleccionar el repositorio
3. Configurar:
   - **Name**: `volley-club-manager-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`

### 3.2 Agregar variables de entorno

En **Environment**, agregar:

```
VITE_SUPABASE_URL=<url-de-supabase>
VITE_SUPABASE_ANON_KEY=<anon-key-de-supabase>
VITE_API_URL=https://volley-club-manager-api.onrender.com
```

### 3.3 Deploy

1. Click en **Deploy**
2. Esperar a que se compile
3. Una vez completado, obtendrás una URL como: `https://volley-club-manager-frontend.onrender.com`

## 🔄 Paso 4: Configurar CORS

Si obtienes errores CORS, actualizar `backend/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://volley-club-manager-frontend.onrender.com",
        "https://localhost:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Hacer push a GitHub y Render se redesplegará automáticamente.

## ✅ Validación Post-Deployment

### Verificar Backend

```bash
curl https://volley-club-manager-api.onrender.com/health
```

Deberías recibir:
```json
{"status": "healthy"}
```

### Verificar API

```bash
curl https://volley-club-manager-api.onrender.com/docs
```

Deberías ver la documentación interactiva de Swagger.

### Verificar Frontend

1. Abrir `https://volley-club-manager-frontend.onrender.com`
2. Debería cargar la aplicación
3. Intentar registrarse y crear un club

## 🔧 Troubleshooting

### Backend no inicia

**Error**: "ModuleNotFoundError: No module named 'fastapi'"

**Solución**: 
- Verificar que `requirements.txt` está en `backend/`
- Verificar que el Build Command incluye `pip install -r requirements.txt`
- En Render, chequear logs en **Logs** sección

### Frontend no conecta al backend

**Error**: CORS error o "Failed to fetch"

**Solución**:
- Verificar que `VITE_API_URL` es correcto en variables de entorno
- Verificar que backend está corriendo (chequear `/health` endpoint)
- Actualizar CORS en `main.py` con la URL del frontend
- Hacer rebuild del frontend

### Base de datos no responde

**Error**: "could not connect to server"

**Solución**:
- Verificar que `DATABASE_URL` es válida
- En Supabase, verificar que la base de datos está activa
- Comprobar que el IP de Render está permitido en Supabase firewall

## 📊 Monitoreo

### Ver logs en Render

1. En el servicio, ir a **Logs**
2. Ver en tiempo real los logs de la aplicación

### Métricas

- En **Metrics**, ver CPU, Memoria, Requests

### Auto-deployment

Render automáticamente redespliega cuando haces push a GitHub:

```bash
git add .
git commit -m "Update configuration"
git push origin main
```

## 🔒 Seguridad

### Checklist de seguridad antes de producción

- [ ] `SUPABASE_JWT_SECRET` está correctamente configurado
- [ ] `DATABASE_URL` usa la contraseña correcta
- [ ] CORS está configurado solo para dominios permitidos
- [ ] Variables de entorno no están en el código
- [ ] `.env` está en `.gitignore`
- [ ] Se está usando HTTPS (Render lo proporciona automáticamente)

## 💡 Tips

1. **Free Tier Limitations**: El plan Free de Render hace spin-down si no hay tráfico. Para producción, considerar paid plans.

2. **Database Backups**: En Supabase, ir a **Backups** para configurar backups automáticos.

3. **Monitoring**: Configurar alertas en Supabase y Render para detectar problemas.

4. **CI/CD**: Render integra automáticamente con GitHub - cada push redespliega.

5. **Dominios Personalizados**: En Render, puedes conectar un dominio personalizado. En Supabase, habilitar "Auto Hostname" si lo necesitas.

## 📞 Support

Si encuentras problemas:

1. Chequear los logs en Render
2. Verificar la documentación de Render y Supabase
3. Probar localmente primero
4. Crear un issue en GitHub del proyecto

---

¡Tu aplicación VoleyClubManager está lista para producción! 🎉
