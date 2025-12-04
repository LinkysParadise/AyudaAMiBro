@echo off
REM Quick Start Script for VoleyClubManager - Windows

echo.
echo ========================================
echo VoleyClubManager - Quick Start
echo ========================================
echo.

REM Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js v16+
    pause
    exit /b 1
)

REM Check for Python
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Python is not installed. Please install Python 3.9+
    pause
    exit /b 1
)

echo [✓] Node.js found: 
node --version
echo [✓] Python found:
python --version
echo.

REM Setup Backend
echo ========================================
echo Setting up Backend...
echo ========================================
cd backend

if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

if not exist .env (
    echo.
    echo [!] Creating .env file. Please edit it with your Supabase credentials.
    copy .env.example .env
    echo [!] .env created. Edit backend\.env with your Supabase credentials
    pause
)

echo.
echo Backend setup complete!
echo To start backend: cd backend ^& venv\Scripts\activate ^& uvicorn main:app --reload
echo.

REM Setup Frontend
echo ========================================
echo Setting up Frontend...
echo ========================================
cd ../frontend

echo Installing npm dependencies...
call npm install

if not exist .env.local (
    echo.
    echo [!] Creating .env.local file. Please edit it with your Supabase credentials.
    copy .env.example .env.local
    echo [!] .env.local created. Edit frontend\.env.local with your Supabase credentials
    pause
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo.
echo 1. Edit backend\.env with your Supabase credentials
echo 2. Edit frontend\.env.local with your Supabase credentials
echo 3. Start backend:
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn main:app --reload
echo.
echo 4. Start frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 5. Open browser and go to http://localhost:5173
echo.
pause
