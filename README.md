# 🎮 Call of Coders

> The coding battleground. Learn Python, JavaScript, and TypeScript by actually coding.

[![Deploy Frontend](https://img.shields.io/badge/Frontend-Vercel-black)](https://vercel.com)
[![Deploy Backend](https://img.shields.io/badge/Backend-Railway-purple)](https://railway.app)
[![Database](https://img.shields.io/badge/Database-Turso-blue)](https://turso.tech)

---

## Features

- **Interactive Lessons** — 7 lessons per stage with live code execution and concept visualizers
- **Real Challenges** — LeetCode-style problems from easy to expert, no hand-holding
- **Side Quests** — 10 optional challenges per stage for bonus Learning Points
- **Hint System** — Spend LP to unlock hints; no free spoon-feeding
- **3 Languages** — Python 🐍, JavaScript ⚡, TypeScript 🔷
- **8-bit RPG Sprites** — Choose your class: Warrior, Mage, Archer
- **Forum (War Room)** — Ask questions, share solutions, vote on answers
- **Admin Console** — Full user/forum management with broadcast system
- **PWA** — Installable on Android and iPhone from the browser
- **GitHub Pages** — Auto-deploy your solutions as a portfolio after intermediate stages
- **Ad-supported** — Free 14-day trial with ads; ₹99/month to go ad-free

---

## Tech Stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | React 18, Vite, Tailwind CSS, Monaco Editor |
| Backend    | Node.js, Express |
| Database   | SQLite via sql.js (dev) / Turso libsql (prod) |
| Auth       | JWT + bcrypt |
| Code Runner| Python + Node.js + tsx (TypeScript) subprocess execution |
| Mobile     | Capacitor (Android + iOS) |
| Hosting    | Vercel (frontend) + Railway (backend) |

---

## Local Development

```bash
# 1. Backend
cd backend
cp .env.example .env        # edit JWT_SECRET
npm install
node src/db/seed.js         # create demo/admin accounts
node src/index.js            # runs on :3001

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                  # runs on :5173
```

**Demo accounts:**
| Account | Email | Password | Role |
|---------|-------|----------|------|
| Demo    | demo@callofcoders.io | demo123 | Free trial |
| Alpha   | demo@callofcoders.io | demo123 | Premium |
| Admin   | test@coc.io | test123 | Admin |

---

## Deploy to Production

### 1. Database — Turso

```bash
npm install -g @tursodatabase/turso-cli
turso auth login
turso db create callofcoders
turso db show callofcoders     # copy URL
turso db tokens create callofcoders  # copy token
```

### 2. Backend — Railway

1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Select this repo → select `backend/` as root
3. Add environment variables:
   ```
   PORT=3001
   JWT_SECRET=your-random-secret
   TURSO_URL=libsql://your-db.turso.io
   TURSO_TOKEN=your-token
   FRONTEND_URL=https://your-app.vercel.app
   ```
4. Copy the Railway deployment URL

### 3. Frontend — Vercel

```bash
cd frontend
npm install -g vercel
vercel
```

Set environment variable in Vercel dashboard:
```
VITE_API_URL=https://your-backend.railway.app
```

---

## Mobile Apps

### Android (works on Windows)

```bash
cd frontend
npm run build
npx cap sync
npx cap open android    # opens Android Studio
# Build → Generate Signed APK → Upload to Play Store
```

### iOS (requires Mac + Apple Developer account $99/year)

```bash
npx cap open ios        # opens Xcode
# Product → Archive → Distribute
```

---

## Project Structure

```
CallofCoders/
├── backend/
│   ├── src/
│   │   ├── db/          # Schema, curriculum data, seed
│   │   ├── middleware/  # Auth, admin auth
│   │   ├── routes/      # auth, challenges, progress, forum, admin, run
│   │   └── services/    # codeRunner, github deploy
│   ├── .env.example
│   └── railway.json
└── frontend/
    ├── src/
│   │   ├── components/  # Navbar, game sprites, visualizers
│   │   ├── pages/       # All route pages including admin console
│   │   └── services/    # API client, lesson progress
    ├── public/          # manifest.json, sw.js, icons
    ├── capacitor.config.json
    └── vercel.json
```

---

Built with ❤️ — Learn to code by actually coding.
