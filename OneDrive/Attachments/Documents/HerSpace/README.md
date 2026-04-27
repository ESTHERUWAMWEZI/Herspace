# HerSpace 💜

A safe, private health and wellness web app for young women in Rwanda. Built with React, TypeScript, Express, and Gemini AI.

---

## Features

- **Home** — Hero section with illustrated landing page and feature overview
- **Learn** — Health library with 4 interactive topic books (body, safe choices, HIV, cycle)
- **Ask** — AI-powered Q&A chat using Gemini 2.5 Flash with a HerSpace-specific health prompt
- **Track My Cycle** — Flo-style menstrual cycle predictor with:
  - Accurate phase calculations (ovulation = cycle length − 14)
  - SVG cycle wheel showing menstrual, follicular, fertile, ovulation, and luteal phases
  - Safe/danger zone indicators
  - Confirmation step before predicting
  - Voice input (say "predict", "read", or a cycle number)
  - Text-to-speech read-aloud
- **Bilingual** — Full English and Kinyarwanda support throughout
- **Emergency lines** — Isange One Stop Centre (3512) and RBC (114) always visible

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express, TypeScript |
| AI | Google Gemini 2.5 Flash (`@google/generative-ai`) |
| Accessibility | Web Speech API (voice input + text-to-speech) |
| Deployment | Render (single Express server serves both API and built React app) |

---

## Project Structure

```
HerSpace/
├── server/
│   ├── index.ts              # Express server (API + static serving in production)
│   └── routes/
│       └── ask.ts            # POST /api/ask — Gemini AI endpoint with retry logic
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── tracker/
│   │       ├── CycleWheel.tsx        # SVG phase wheel
│   │       └── ConfirmationModal.tsx
│   ├── contexts/
│   │   └── LanguageContext.tsx       # EN/RW language toggle
│   ├── lib/
│   │   ├── cycleCalc.ts              # Flo-style cycle math
│   │   └── translations.ts           # All UI strings in EN and RW
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Learn.tsx
│   │   ├── Ask.tsx
│   │   └── Tracker.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── favicon.svg
├── .env.example              # Environment variable template
├── render.yaml               # Render deployment config
├── vite.config.ts            # Vite config with /api proxy to Express
├── tsconfig.json             # Frontend TypeScript config
├── tsconfig.server.json      # Backend TypeScript config (CommonJS output)
└── package.json
```

---

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd HerSpace
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
GEMINI_API_KEY=your_key_here    # get free at aistudio.google.com/app/apikey
GEMINI_MODEL=gemini-2.5-flash
PORT=3001
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Run in development

```bash
npm run dev
```

- Frontend → http://localhost:5173
- Backend API → http://localhost:3001

Vite automatically proxies all `/api/*` requests to the Express server.

### 4. Build for production

```bash
npm run build
```

This creates:
- `dist/` — built React frontend
- `dist-server/` — compiled Express server

### 5. Run in production

```bash
NODE_ENV=production npm start
```

The Express server serves the React app as static files and handles all `/api/*` routes.

---

## Cycle Calculation Logic

The tracker uses Flo-style math, not random estimation:

```
ovulation_day  = cycle_length − 14
fertile_start  = ovulation_day − 5
fertile_end    = ovulation_day + 1

Phases:
  Menstrual   → days 1 to period_length
  Follicular  → days period_length+1 to fertile_start−1   (safe)
  Fertile     → days fertile_start to ovulation_day−1     (danger)
  Ovulation   → ovulation_day                             (peak danger)
  Luteal      → days fertile_end+1 to cycle_length        (safe)

Next period   → last_period_date + cycle_length days
```

Supports any cycle length from 21 to 40 days.

---

## AI Chat

The `/api/ask` endpoint sends conversation history to Gemini with a HerSpace-specific system prompt. Features:

- Non-judgmental, age-appropriate responses
- Automatically responds in Kinyarwanda when the user writes in Kinyarwanda
- Surfaces Isange (3512) and RBC (114) for emergencies
- Automatic retry (up to 3×) on 503 service-busy errors
- User-friendly error messages for quota or availability issues
- Conversation history preserved per session (nothing is stored server-side)

---

## Deployment on Render

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → **New → Web Service** → connect your repo
3. Render will detect `render.yaml` automatically
4. Add the following environment variables in the Render dashboard:

| Variable | Value |
|---|---|
| `GEMINI_API_KEY` | Your Gemini API key |
| `GEMINI_MODEL` | `gemini-2.5-flash` |
| `CLIENT_URL` | Your Render app URL (e.g. `https://herspace.onrender.com`) |

**Build command:** `npm install && npm run build`  
**Start command:** `npm start`

---

## Emergency Lines

Always displayed in the app footer and AI chat:

- **Isange One Stop Centre:** 3512
- **Rwanda Biomedical Centre (RBC):** 114

---

## License

Built for young women in Rwanda. 💜
