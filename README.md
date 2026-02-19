# Muktai Xerox

A full-stack web application for **Muktai Xerox** — a digital government form filling service center based in Osmanabad, Maharashtra, India.

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Zustand, React Hook Form + Zod, Recharts, Framer Motion, i18next (EN/Hi/Mr), jsPDF + html2canvas
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT auth

## Project Structure

```
muktai-xerox/
├── client/          # React frontend (Vite)
├── server/          # Express API
└── README.md
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend

```bash
cd server
npm install
cp .env.example .env   # edit .env if needed
npm run dev            # runs on http://localhost:5000
```

### Seed data (optional)

```bash
cd server
npm run seed
# Creates admin user: username=admin, password=admin123
# Creates 5 sample customers and 10 sample applications
```

### Frontend

```bash
cd client
npm install
npm run dev            # runs on http://localhost:5173
```

The frontend proxies `/api` to the backend (see `vite.config.ts`).

## Environment Variables

**Server (`.env`):**

- `MONGODB_URI` — MongoDB connection string (default: `mongodb://localhost:27017/muktai-xerox`)
- `JWT_SECRET` — Secret for JWT signing
- `PORT` — API port (default: 5000)
- `CLIENT_URL` — Frontend URL for CORS (default: http://localhost:5173)

## Features

- **Public:** Home, Services (25+ government forms), multi-step Apply form, Track by ID/phone, Contact with WhatsApp
- **Admin (JWT):** Dashboard, All Requests (filters, status update, Auto-Fill), Customers, Auto-Fill Tool, Forms Library, Analytics (Recharts), Settings
- **i18n:** English, Hindi, Marathi (navbar toggle)
- **Auto-Fill:** Profile fields mapped to form templates; export filled view as PDF

## Deploy live (GitHub → Vercel + Render)

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for step-by-step instructions to deploy using GitHub:

- **Frontend** → Vercel (or Netlify), connected to your GitHub repo
- **Backend** → Render, connected to the same repo (root directory: `server`)
- **Database** → MongoDB Atlas (free tier)

After connecting the repo, every push to `main` will trigger automatic deploys.

---

## Deployment (manual reference)

### Netlify (Frontend)

1. Build: `cd client && npm run build`
2. Publish directory: `dist`
3. Redirects: add `/_redirects` with `/* /index.html 200` for SPA routing
4. Environment: set `VITE_API_URL` if API is on a different origin (and use it in `api.ts` baseURL)

### Railway / Render (Backend)

1. Set env vars: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your Netlify URL)
2. Build: `npm run build` (or use `npm start` with `node dist/index.js`)
3. Start: `npm start`

After deployment, set the frontend `api` baseURL to your backend URL (e.g. `https://your-app.railway.app/api`) for production.

## License

MIT
