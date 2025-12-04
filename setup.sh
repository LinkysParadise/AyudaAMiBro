#!/bin/bash

# Quick Start Script for VoleyClubManager - macOS/Linux

echo ""
echo "========================================"
echo "VoleyClubManager - Quick Start"
echo "========================================"
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed. Please install Node.js v16+"
    exit 1
fi

# Check for Python
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python is not installed. Please install Python 3.9+"
    exit 1
fi

echo "[✓] Node.js found: $(node --version)"
echo "[✓] Python found: $(python3 --version)"
echo ""

# Setup Backend
echo "========================================"
echo "Setting up Backend..."
echo "========================================"
cd backend

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing Python dependencies..."
pip install -r requirements.txt

if [ ! -f ".env" ]; then
    echo ""
    echo "[!] Creating .env file. Please edit it with your Supabase credentials."
    cp .env.example .env
    echo "[!] .env created. Edit backend/.env with your Supabase credentials"
fi

echo ""
echo "Backend setup complete!"
echo "To start backend: cd backend && source venv/bin/activate && uvicorn main:app --reload"
echo ""

# Setup Frontend
echo "========================================"
echo "Setting up Frontend..."
echo "========================================"
cd ../frontend

echo "Installing npm dependencies..."
npm install

if [ ! -f ".env.local" ]; then
    echo ""
    echo "[!] Creating .env.local file. Please edit it with your Supabase credentials."
    cp .env.example .env.local
    echo "[!] .env.local created. Edit frontend/.env.local with your Supabase credentials"
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo ""
echo "1. Edit backend/.env with your Supabase credentials"
echo "2. Edit frontend/.env.local with your Supabase credentials"
echo "3. Start backend (in terminal 1):"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   uvicorn main:app --reload"
echo ""
echo "4. Start frontend (in terminal 2):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "5. Open browser and go to http://localhost:5173"
echo ""
