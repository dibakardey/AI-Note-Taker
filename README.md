# AI Note Taker

Minimal monorepo scaffold with a Vite + React + TypeScript frontend and an Express + TypeScript backend.

Quick start (macOS / zsh):

```bash
# from project root
npm install
npm run dev
```

This will run the frontend (Vite) on http://localhost:5173 and backend on http://localhost:4000.

Project layout:
- packages/frontend - Vite + React + TypeScript app
- packages/backend - Express + TypeScript server

APIs:
- GET /api/notes
- POST /api/notes
- POST /api/summarize

Next steps:
- Replace mock summarize with a real NLP/LLM integration
- Add authentication and persistent DB
