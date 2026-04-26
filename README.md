# HopeWorks NGO

Simple volunteer-task web app with:
- `frontend` (React, port `3000`)
- `backend` (Node/Express/MongoDB, port `5000`)

## 1) One-time setup

1. Install Node.js LTS: https://nodejs.org
2. Clone the repo:
```bash
git clone https://github.com/ShiroOni23/hopeworks-ngo.git
cd hopeworks-ngo
```

## 2) Environment files (important)

Create `backend/.env` from `backend/.env.example` and fill real values.

Windows PowerShell:
```powershell
Copy-Item backend\\.env.example backend\\.env
```

Optional: create `frontend/.env` from `frontend/.env.example` if you want frontend Google client ID from env.

Windows PowerShell:
```powershell
Copy-Item frontend\\.env.example frontend\\.env
```

Easy option for non-technical users:
- Double-click `setup-env.bat`
- It auto-creates env files and opens them in Notepad
- Paste values, save, close

## 3) Run app (easy way on Windows)

Double-click `run-local.bat`

It opens 2 terminals and starts backend + frontend.

Then open:
- `http://localhost:3000`

## 4) Run app (manual way)

Backend:
```bash
cd backend
npm install
npm start
```

Frontend:
```bash
cd frontend
npm install
npm start
```

## 5) Login notes

- Email/password works with register/login flow.
- Google login requires valid Google OAuth Client configuration for:
  - Authorized JavaScript origin: `http://localhost:3000`

## Security note (please read)

Do **not** commit real `.env` files to GitHub, even in private repos.
- Team-safe approach: keep `.env.example` in repo
- Share real `.env` values only in private channel (WhatsApp private message, 1Password, Bitwarden, etc.)
