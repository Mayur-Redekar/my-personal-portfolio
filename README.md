# Mayur — MERN Portfolio (Render Production Deployment)

A responsive React + Vite portfolio with an Express + MongoDB API, protected Admin panel, Experience management, contact inbox and MongoDB-backed resume upload.

## Architecture

- **Render Static Site:** React + Vite frontend.
- **Render Web Service:** Node.js + Express backend/API.
- **MongoDB Atlas:** persistent database and uploaded resume storage.
- **Custom domain:** connect your permanent domain to the Render Static Site.

Vercel is not used. The `render.yaml` file contains a Render Blueprint for both services.

## Requirements

- Node.js 20 or newer
- GitHub account
- Render account
- MongoDB Atlas account
- Your domain registrar/DNS account

## Deploy using Render Blueprint (recommended)

### 1. Push the project to GitHub

1. Extract this ZIP.
2. Open the `portfolio_work` folder.
3. Create a GitHub repository and push the contents of this folder (the `render.yaml` file must be at the repository root).
4. Do not commit `.env` files, database credentials, admin keys or private resume files.

### 2. Create MongoDB Atlas database

1. Create a MongoDB Atlas cluster.
2. Create a database user and password.
3. In **Network Access**, allow connections from Render. For initial setup, `0.0.0.0/0` is the common option when Render outbound IPs are not fixed; use a strong database password and least-privilege database user.
4. Copy the application connection string. Replace the username, password and database name. URL-encode special characters in the password.
5. Keep this URI private. It belongs only in Render's backend environment variables.

### 3. Deploy both Render services

1. In Render, choose **New → Blueprint**.
2. Connect the GitHub repository containing `render.yaml`.
3. Render should detect two services:
   - `mayur-portfolio-api` — Node web service
   - `mayur-portfolio-frontend` — static site
4. Enter the requested values for `MONGO_URI`, `ADMIN_API_KEY` and `CLIENT_URL`.
5. Deploy the Blueprint.

For the first deployment, use the frontend's generated Render URL as `CLIENT_URL`, e.g. `https://mayur-portfolio-frontend.onrender.com`. If Render has not generated the URL yet, create the services first, then set `CLIENT_URL` in the backend service's Environment page and redeploy it.

`ADMIN_API_KEY` must be a private random string of at least 32 characters. Generate one locally, for example:
- macOS/Linux: `openssl rand -hex 32`
- PowerShell: `[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))`

Do not use the example placeholder as your real key.

### 4. Verify the backend

Open:

`https://YOUR-BACKEND.onrender.com/api/health`

A healthy response should return HTTP 200 and show that the database is connected.

### 5. Configure the frontend API URL

The Blueprint sets:

`VITE_API_URL=https://mayur-portfolio-api.onrender.com/api`

If you rename the backend service in Render, update `VITE_API_URL` on the frontend Static Site to the exact backend URL plus `/api`, then trigger a new frontend deploy. Vite environment variables are embedded at build time.

### 6. Set the final CORS origins

In the backend Web Service → **Environment**, set `CLIENT_URL` to the exact frontend origins, comma-separated and without trailing slashes.

Example (replace with your actual URLs):

`https://yourdomain.com,https://www.yourdomain.com,https://mayur-portfolio-frontend.onrender.com`

Include only the origins you actually use. Save changes and redeploy the backend.

## Connect your permanent domain to Render

Do this after the frontend Static Site has been created and deployed.

1. In Render, open the **frontend Static Site**.
2. Open **Settings → Custom Domains**.
3. Click **Add Custom Domain** and enter your apex/root domain, e.g. `yourdomain.com`.
4. Add `www.yourdomain.com` too if you want both versions to work.
5. Render will display the exact DNS records required for your domain.
6. Sign in to the website where you purchased your domain and open DNS Management / DNS Records.
7. Add the records exactly as Render displays them. Depending on your DNS provider and domain, Render may request an ALIAS/ANAME or A record for the root domain and a CNAME for `www`.
8. Remove conflicting old A, AAAA or CNAME records for the same hostnames. Do not delete unrelated MX, TXT or email records.
9. Return to Render and wait for domain verification and TLS certificate provisioning. DNS propagation can take some time.
10. Choose your preferred canonical domain (root or `www`) and configure the redirect in Render if available.
11. Update backend `CLIENT_URL` to include every frontend hostname that should be allowed, e.g. both root and `www`.
12. Open the frontend Static Site → Environment and add/confirm the custom frontend domain is used by the browser. The API URL remains the backend Render URL unless you separately configure a backend custom subdomain.

**Important:** Use the DNS values shown in your Render dashboard. Do not copy DNS values from a tutorial because the required target can vary by setup. Keep your domain registrar's nameservers unchanged unless you intentionally move DNS hosting.

## Required Render environment variables

### Backend Web Service (`mayur-portfolio-api`)

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `ADMIN_API_KEY` | Private random secret, at least 32 characters |
| `CLIENT_URL` | Comma-separated frontend origins, no trailing slash |
| `PORT` | Do not set; Render provides it |

### Frontend Static Site (`mayur-portfolio-frontend`)

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://YOUR-BACKEND.onrender.com/api` |

Never put `MONGO_URI` or `ADMIN_API_KEY` in frontend variables. Any variable prefixed with `VITE_` is exposed to the browser.

## Admin panel

1. Visit `https://YOUR-FRONTEND-DOMAIN/admin`.
2. Enter the same `ADMIN_API_KEY` configured on the backend.
3. Manage Projects, Skills, Certifications, Explore Technologies, Focus Areas, Experience, About Me, Contact Inbox and Resume.
4. Upload your actual PDF in **Admin → Resume** (maximum 10 MB). The file is stored in MongoDB, not on Render's temporary filesystem.

Do not share the admin key or put it in GitHub. If it is exposed, rotate it in Render's backend Environment settings.

## Custom domain and API notes

- You can keep the API on its default `onrender.com` URL and use your permanent domain only for the frontend.
- If you later add an API subdomain such as `api.yourdomain.com`, add it to the backend service's Custom Domains and update `VITE_API_URL` to `https://api.yourdomain.com/api`.
- After changing `VITE_API_URL`, redeploy the frontend because Vite injects it during the build.
- After changing `CLIENT_URL`, redeploy/restart the backend.

## Local development

Backend:
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Frontend (another terminal):
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Frontend local URL: `http://localhost:5173`
Backend local URL: `http://localhost:5000`

## Health check

`GET /api/health` returns HTTP 200 only when MongoDB is connected. Render uses this endpoint as the backend health check.

## Production checklist

- [ ] GitHub repository contains `render.yaml` at its root.
- [ ] MongoDB Atlas database user and network access configured.
- [ ] Render backend environment variables configured.
- [ ] Backend `/api/health` returns HTTP 200.
- [ ] Frontend `VITE_API_URL` points to the backend `/api`.
- [ ] Backend `CLIENT_URL` contains the final frontend domain(s).
- [ ] Permanent domain DNS records verified in Render.
- [ ] HTTPS/TLS certificate active.
- [ ] Admin login works.
- [ ] Add real portfolio content and upload your real resume.
- [ ] Test contact form, project pages, Experience section and page refreshes.
- [ ] Take a MongoDB backup before major content/schema changes.

## Hosting notes

- Render Free web services may spin down after inactivity and take time to wake up. This can make the first API request feel slow. Check Render's current plan details for limits.
- Contact rate limiting in this project is in-memory and resets on service restart; for high traffic or multiple backend instances, use a shared rate-limit store.
- Resume PDFs are stored in MongoDB documents. Keep uploads within the 10 MB application limit and maintain database backups.
