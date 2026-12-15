# Deployment (free tiers)

Order matters: database, then backend, then frontend, then fix CORS.

## 1. Neon (PostgreSQL)
1. Sign in at https://neon.tech, create a project (name: `portfolio`, region closest to your Render region).
2. Open **Connection details**. You get `postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require`.
3. Convert it to the three values the backend reads:
   - `DATABASE_URL` = `jdbc:postgresql://HOST/DBNAME?sslmode=require`
   - `DATABASE_USERNAME` = `USER`
   - `DATABASE_PASSWORD` = `PASSWORD`
   (Do not paste `postgresql://user:pass@...` as the URL; JDBC needs the form above.)

## 2. Render (backend)
1. https://render.com, **New > Web Service**, connect the GitHub repo `portfolio-v2`.
2. Settings:
   - Language: **Docker**
   - Root Directory: `backend` (Dockerfile path `./Dockerfile`)
   - Instance type: **Free**
   - Health Check Path: `/actuator/health`
3. Environment variables:

   | Name | Value |
   |---|---|
   | `DATABASE_URL` | JDBC URL from step 1 |
   | `DATABASE_USERNAME` | from Neon |
   | `DATABASE_PASSWORD` | from Neon |
   | `CORS_ALLOWED_ORIGINS` | your Vercel URL, e.g. `https://portfolio-v2.vercel.app` (set after step 3; no trailing slash; comma-separate several) |
   | `CONTACT_NOTIFY_TO` | optional, email to notify on contact messages |
   | `SPRING_MAIL_HOST/PORT/USERNAME/PASSWORD` | optional, SMTP details (Gmail needs an app password) |

   Render sets `PORT` itself; the app reads it.
4. Deploy. Flyway creates the schema and seeds content on first start.
5. Check `https://<service>.onrender.com/actuator/health` returns `{"status":"UP"}` and `/api/v1/projects` returns JSON.
   The first request after 15 min idle takes 30-60 s (cold start); the frontend fallback JSON covers this.

## 3. Vercel (frontend)
1. https://vercel.com, **Add New > Project**, import the repo.
2. Root Directory: `frontend`. Framework preset: Vite (build `npm run build`, output `dist`).
3. Environment variable: `VITE_API_URL` = the Render origin, e.g. `https://<service>.onrender.com` (no trailing slash).
4. Deploy, then copy the Vercel URL.

## 4. Close the loop
- Put the Vercel URL into Render's `CORS_ALLOWED_ORIGINS` and redeploy the backend.
- Open the site, submit the contact form, and check the row in Neon (`contact_message`).
- Optional: add a custom domain in Vercel, then add it to `CORS_ALLOWED_ORIGINS` too.

## Notes
- Secrets live only in the dashboards. Never commit `.env`.
- Neon free databases auto-suspend; the first query after idle adds about a second.
- If a project is added later, see `adding-a-project.md`, then redeploy.
