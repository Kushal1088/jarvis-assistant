# J.A.R.V.I.S. AI Assistant

A production-grade, voice-activated virtual assistant powered by a Python Flask + SQLAlchemy backend and a React + Vite frontend. It features local OS integration, SQLite history logging, a dynamic time-sensitive startup greeting, and a high-tech glassmorphic UI.

---

## 📂 Project Architecture

```
d:\desktop\project\jarvis-assistant
├── package.json                   # Root runner (starts both in parallel)
├── README.md                      # Setup manual
├── backend/                       # Python Flask backend
│   ├── .env                       # Local environment configurations
│   ├── requirements.txt           # Python dependency listings
│   ├── run.py                     # Entry point (runs diagnostics & schema setups)
│   └── app/                       # Decoupled backend architecture
│       ├── config/
│       ├── database/
│       ├── models/
│       ├── services/
│       ├── routes/
│       └── utils/
└── frontend/                      # React + Vite frontend
    ├── package.json               # Node packaging dependencies
    ├── vite.config.js             # Compilers (handles auto-opening browser)
    ├── index.html                 # DOM root
    └── src/                       # React modules & assets
        ├── components/
        └── services/
```

---

## 🛠️ Installation & Setup

### 1. Prerequisite Installations
- Ensure you have **Python 3.8+** installed.
- Ensure you have **Node.js 18+** installed.

### 2. Backend Configuration
1. Navigate into the `backend/` folder:
   ```bash
   cd backend
   ```
2. Install Python packages:
   ```bash
   pip install -r requirements.txt
   ```
3. Initialize the environment configuration. Copy the example template:
   ```bash
   copy .env.example .env
   ```
4. Customize `.env` values (e.g., ports or SQLite paths) as needed.

### 3. Frontend Configuration
1. Navigate into the `frontend/` folder:
   ```bash
   cd ../frontend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```

---

## 🚀 Running the Workspace

You can run the complete project with a single command from the **root directory (`d:\desktop\project\jarvis-assistant`)**:

```bash
npm run dev
```

### What this does:
- Starts the Flask API backend in the background on port `5000`.
- Launches the Vite React dev server on port `3000`.
- Auto-opens your browser to `http://localhost:3000`.
- Outputs all server logs side-by-side in your console using `concurrently`.
- Connects automatically to the SQLite database (`backend/jarvis.db`).
