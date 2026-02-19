# Deploy Muktai Xerox Live (using GitHub)

Deploy the **frontend** and **backend** by connecting your GitHub repo to free hosting. The backend needs a **MongoDB** database (MongoDB Atlas free tier).

---

## 1. MongoDB Atlas (database)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and sign up / log in.
2. Create a **free cluster** (M0).
3. **Database Access** → Add New Database User → create a user and password (save them).
4. **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`) for Render.
5. **Database** → Connect → **Drivers** → copy the connection string. It looks like:
   ```text
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `USER` and `PASSWORD` with your DB user. Add a database name:
   ```text
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/muktai-xerox?retryWrites=true&w=majority
   ```
   Save this as your **MONGODB_URI** (you’ll use it in Render).

---

## 2. Deploy backend (Render) – connects to GitHub

1. Go to [render.com](https://render.com) and sign up (GitHub login is easiest).
2. **Dashboard** → **New +** → **Web Service**.
3. **Connect a repository** → choose **rutikeshpawar/vijay-Muktai_Xerox** (authorize if needed).
4. Configure the service:
   - **Name:** `muktai-xerox-api` (or any name).
   - **Region:** pick one close to you.
   - **Root Directory:** `server` (important).
   - **Runtime:** Node.
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
5. **Environment variables** (Add Environment Variable):
   - `MONGODB_URI` = your Atlas connection string from step 1.
   - `JWT_SECRET` = any long random string (e.g. generate at [randomkeygen.com](https://randomkeygen.com)).
   - `CLIENT_URL` = leave empty for now; you’ll set it after deploying the frontend.
6. Click **Create Web Service**. Wait for the first deploy to finish.
7. Copy your **backend URL**, e.g. `https://muktai-xerox-api.onrender.com`.
8. (Optional) Run seed once: in Render **Shell** (or locally with `MONGODB_URI` pointing to Atlas), run `npm run seed` from the `server` folder.

Then set **CLIENT_URL** in Render to your **frontend URL** (from step 3) so CORS works, e.g. `https://vijay-muktai-xerox.vercel.app`.

---

## 3. Deploy frontend (Vercel) – connects to GitHub

1. Go to [vercel.com](https://vercel.com) and sign up (GitHub login).
2. **Add New** → **Project** → import **rutikeshpawar/vijay-Muktai_Xerox**.
3. Configure the project:
   - **Root Directory:** click **Edit** → set to `client` (so Vercel builds the React app).
   - **Framework Preset:** Vite (should be detected).
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables** → Add:
   - **Name:** `VITE_API_URL`  
   - **Value:** your **backend URL from step 2** (no trailing slash), e.g. `https://muktai-xerox-api.onrender.com`
5. Click **Deploy**. Wait for the build to finish.
6. Copy your **frontend URL**, e.g. `https://vijay-muktai-xerox.vercel.app`.

---

## 4. Connect backend and frontend

1. In **Render** (backend):  
   Open your service → **Environment** → set **CLIENT_URL** to your **Vercel frontend URL** (e.g. `https://vijay-muktai-xerox.vercel.app`). Save. Redeploy if needed.
2. In **Vercel** (frontend):  
   You already set **VITE_API_URL** to the Render backend URL, so the app will call the live API. No change needed unless you change the backend URL.

---

## 5. Auto-deploy on GitHub push

- **Vercel** and **Render** are already connected to your GitHub repo. Every push to `main` will:
  - Trigger a new **frontend** build and deploy on Vercel.
  - Trigger a new **backend** build and deploy on Render.

---

## Quick checklist

| Step | Where | What |
|------|--------|------|
| 1 | MongoDB Atlas | Create cluster, user, get **MONGODB_URI** |
| 2 | Render | New Web Service, root `server`, add **MONGODB_URI**, **JWT_SECRET**, then **CLIENT_URL** (frontend URL) |
| 3 | Vercel | New Project, root `client`, add **VITE_API_URL** = backend URL |
| 4 | Render | Set **CLIENT_URL** = Vercel frontend URL |

---

## Optional: Netlify instead of Vercel

1. [netlify.com](https://netlify.com) → Add new site → Import from Git → choose **vijay-Muktai_Xerox**.
2. **Base directory:** `client`.  
   **Build command:** `npm run build`.  
   **Publish directory:** `client/dist` (or `dist` if base is already `client`).
3. Add **Environment variable:** `VITE_API_URL` = your Render backend URL.
4. Deploy. Then set **CLIENT_URL** in Render to your Netlify URL (e.g. `https://something.netlify.app`).

The repo already includes `client/public/_redirects` for SPA routing on Netlify.

---

## Troubleshooting

- **CORS errors in browser:** Ensure **CLIENT_URL** on Render exactly matches your frontend URL (protocol + domain, no trailing slash).
- **API 404 / network error:** Check **VITE_API_URL** on Vercel/Netlify; it must be the backend URL with no `/api` at the end (e.g. `https://muktai-xerox-api.onrender.com`).
- **Render free tier:** The service may sleep after inactivity; the first request after sleep can be slow.
