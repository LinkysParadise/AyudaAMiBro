# ⚡ VoleyClubManager - Quick Reference

## 🚀 Start Here

### First Time Setup
```bash
# Windows
setup.bat

# macOS/Linux
bash setup.sh
```

### Manual Setup (Backend)
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
# Edit .env with Supabase credentials
uvicorn main:app --reload
```

### Manual Setup (Frontend)
```bash
cd frontend
npm install
# Edit .env.local with Supabase credentials
npm run dev
```

---

## 📍 URLs (Development)

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/health |

---

## 🔑 Credentials Needed

### From Supabase Dashboard

**Settings → API:**
- `SUPABASE_URL` → Project URL
- `SUPABASE_KEY` → Service Role Secret
- `VITE_SUPABASE_ANON_KEY` → Anon Public

**Settings → Auth → JWT Settings:**
- `SUPABASE_JWT_SECRET` → JWT Secret

**Settings → Database → Connection Pooling:**
- `DATABASE_URL` → Connection string

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/main.py` | FastAPI entry point |
| `backend/models.py` | Database models |
| `backend/routes_*.py` | API endpoints |
| `frontend/src/App.tsx` | React entry point |
| `frontend/src/pages/*.tsx` | Page components |
| `frontend/src/context/AuthContext.tsx` | Auth state |

---

## 🔌 API Endpoints (Quick)

```
# Clubs
POST   /clubs/              Create club
GET    /clubs/              List clubs
GET    /clubs/{id}          Get club
PATCH  /clubs/{id}          Update club
DELETE /clubs/{id}          Delete club

# Trainers
POST   /clubs/{id}/trainers/        Create
GET    /clubs/{id}/trainers/        List
PATCH  /trainers/{id}               Update
DELETE /trainers/{id}               Delete

# Players
POST   /clubs/{id}/players/         Create
GET    /clubs/{id}/players/         List
PATCH  /players/{id}                Update
DELETE /players/{id}                Delete
POST   /players/{id}/progress       Log progress
GET    /players/{id}/progress       History
```

---

## 🎨 Frontend Pages

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Dashboard - show clubs |
| Login | `/login` | Authentication |
| SignUp | `/signup` | User registration |
| ClubDetail | `/club/:clubId` | Manage club |

---

## 💾 Database Models

```
Usuario → [1:N] → Club → [1:N] → Entrenador
                       ↓
                    [1:N] ↓
                   Jugador → [1:N] → ProgresoJugador
```

---

## 🔒 Auth Flow

```
1. User SignUp → Supabase creates user + JWT
2. User Login → Supabase returns JWT token
3. Frontend stores token in localStorage
4. Each API request: Authorization: Bearer {token}
5. Backend verifies token with SUPABASE_JWT_SECRET
6. Request processed or rejected
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Port already in use | Kill process: `lsof -i :8000` (Mac) or `netstat` (Windows) |
| Module not found (Python) | `pip install -r requirements.txt` |
| Module not found (Node) | `npm install` |
| CORS error | Add frontend URL to CORS in `backend/main.py` |
| "SUPABASE_URL is not defined" | Check `.env` and `.env.local` files |
| Database connection fails | Verify `DATABASE_URL` in `.env` |

---

## 📦 Common Commands

### Backend
```bash
cd backend
pip install -r requirements.txt    # Install deps
uvicorn main:app --reload          # Start dev server
pytest                              # Run tests
flake8 .                            # Check code style
```

### Frontend
```bash
cd frontend
npm install                         # Install deps
npm run dev                         # Start dev server
npm run build                       # Build for prod
npm test                            # Run tests
npm run lint                        # Check code style
```

### Git
```bash
git add .
git commit -m "Description"
git push origin main
```

---

## 🚀 Deploy to Render

1. Push code to GitHub
2. Go to render.com
3. Connect GitHub
4. Create Web Service (backend)
5. Create Static Site (frontend)
6. Add environment variables
7. Deploy!

See `DEPLOYMENT.md` for detailed steps.

---

## 📚 Documentation Files

- **README.md** → General info
- **DEVELOPMENT_SETUP.md** → Local development
- **DEPLOYMENT.md** → Production deployment
- **PROJECT_SUMMARY.md** → Technical details
- **COMPLETION_SUMMARY.md** → Project status
- **QUICK_REFERENCE.md** → This file!

---

## 🎯 Common Tasks

### Create New Component
```bash
cd frontend/src/components
# Create MyComponent.tsx
```

### Create New Page
```bash
cd frontend/src/pages
# Create NewPage.tsx
# Add route in App.tsx
```

### Create New Backend Route
```bash
# Create backend/routes_new.py
# Import and register in main.py
```

### Add npm Package
```bash
cd frontend
npm install package-name
```

### Add Python Package
```bash
cd backend
pip install package-name
pip freeze > requirements.txt
```

---

## 📞 Need Help?

1. Check relevant documentation file
2. Check terminal logs
3. Verify environment variables
4. Try restarting the app
5. Clear cache/node_modules if needed

---

## ✨ Next Steps

- [ ] Complete setup with credentials
- [ ] Test locally (Home → SignUp → Create Club)
- [ ] Try API endpoints (http://localhost:8000/docs)
- [ ] Deploy to Render
- [ ] Share with team
- [ ] Extend with new features

---

**Last Updated:** 2024
**Status:** ✅ Ready to Use
**License:** MIT

