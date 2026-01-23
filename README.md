# CaseBeacon

CaseBeacon is a no-login, privacy-first immigration clarity tool.

- Paste any text you’re comfortable sharing
- Get a plain-language overview + next steps
- Ask questions via a grounded chatbot (answers only from your pasted text + built-in info)
- LIVE: [https://casebeacon.netlify.app/]

## Docker (recommended)

Create a root `.env`:

```bash
GEMINI_API_KEY=YOUR_GEMINI_KEY
GEMINI_MODEL=gemini-1.5-flash
CORS_ORIGIN=http://localhost:5173
PORT=8000
```

Then run:

```bash
docker compose up --build
```

Frontend: http://localhost:5173
Backend health: http://localhost:8000/health

## Local dev

Backend:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Frontend:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
