# Create

Bilingual (**English / ไทย**) ELI5 wiki for **Minecraft Create: Aeronautics** featuring all 35 Aeronautics/Simulated/Offroad blocks, 3 EZ Starter Farms (Iron, Andesite, Brass), 2 Starter Builds (Airship, Car), animated contraption schematics, and a simple Admin Studio.

## Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- **Backend**: Java 21, Spring Boot 3.4, Spring Data JPA
- **Database**: Neon Postgres in production (`DATABASE_URL`), persistent file-backed H2 locally
- **Deployment**: Vercel Services (`frontend` Vite + `backend` container `Dockerfile`)

## Local Development
```bash
# Backend (port 8080, local H2 file DB)
backend\run-dev.cmd

# Frontend (port 5173, proxies /api and /uploads to 8080)
cd frontend
npm install
npm run dev
```

## Production (Vercel + Neon)
1. Connect Neon Postgres via Vercel Marketplace (auto-injects `DATABASE_URL`).
2. Set `ADMIN_PIN` in Vercel Project Environment Variables.
3. Deploy from `main` — Spring Boot auto-parses `DATABASE_URL` and seeds all 40 EN/TH entries on first boot.
