# Hostinger Node.js Web App Deployment Guide — British Sports IPTV

This project uses a unified **React + TypeScript + Vite** frontend served by an **Express** Node.js backend, with separate development (`tsx server.ts`) and production (`node server.js`) startup entry points.

---

## 1. Recommended Hostinger Dashboard Settings (Prebuilt Deployment)

Deploy the project (with compiled frontend `dist/` or `frontend-dist/` and compiled backend `server.bundle.mjs` already built) and configure your Hostinger Node.js Web App as follows:

| Setting | Value |
|---|---|
| **Framework preset** | `Express` |
| **Node.js version** | `24.x` (minimum `24.12.0`) |
| **Root directory** | `./` |
| **Package manager** | `npm` |
| **Entry file** | `server.js` |
| **Start command** | `npm start` |
| **Build command** | Leave blank when prebuilt files are present, or set `npm run build` for source-only deploys |
| **Output directory** | Leave blank (Express serves the compiled frontend directly) |
| **Environment** | `Production` |

> **Why `dist/` can go missing & how this project prevents it:**
> - Some export pipelines (including AI Studio's workspace export) strip the `dist/` directory automatically even when `.gitignore` does not list `dist/`.
> - Running `npm run build` builds the Vite frontend into `dist/` **and** syncs a clean copy into `frontend-dist/` (which is preserved by workspace exports), plus compiles the backend into `server.bundle.mjs`.
> - `server.js` is a minimal production launcher (`process.env.NODE_ENV = 'production'; import('./server.bundle.mjs')`) and **never** runs `npm install`, `npm run build`, `vite`, or `esbuild` at startup.
> - `server.bundle.mjs` resolves the compiled frontend relative to the entry file first (`__dirname/dist`, `entryDir/dist`, `cwd/dist`), then automatically falls back to `frontend-dist/` (`__dirname/frontend-dist`, `entryDir/frontend-dist`, `cwd/frontend-dist`).

---

## 2. Deployment-Stage Build (If Hostinger Excludes Compiled Artifacts)

If you deploy source-only (without `dist/`, `frontend-dist/`, or `server.bundle.mjs`), run the build during **Hostinger's deployment/build stage** — never during production startup:

- **Install command:** `npm ci` (ensure `NODE_ENV` is not forcing `--omit=dev` during install so `vite` and `esbuild` are installed for the build stage, or use `npm ci --include=dev`)
- **Build command:** `npm run build`
- **Start command:** `npm start`
- **Entry file:** `server.js`
- **Output directory:** Leave blank (Express serves `dist/` directly)

Running `npm run build` compiles:
1. Frontend static bundle into `dist/` (and mirrored into `frontend-dist/`).
2. Backend Express server (including the Auto-Blogging & Keyword File Upload API) into `server.bundle.mjs` via `esbuild`.

---

## 3. Environment Variables

Configure environment variables in the Hostinger dashboard (never upload private `.env` files):

| Variable | Scope | Visibility | Required | Notes |
|---|---|---|---|---|
| `PORT` | Runtime | Server-side | Auto-injected by Hostinger | Express binds to `0.0.0.0` using `process.env.PORT` (local fallback `3000`). |
| `NODE_ENV` | Runtime | Server-side | Recommended (`production`) | `server.js` sets `process.env.NODE_ENV = 'production'` automatically. |
| `APP_URL` | Runtime | Server-side | Optional | Public deployment URL (works on custom domains, subdomains, or preview URLs). |
| `ADMIN_PASSCODE` | Runtime | **Private (Server-only)** | **Recommended** | Locks the `/admin` Auto-Blogging & Keyword Upload Panel and all write API routes. If unset on first run, `/admin` shows a one-time password setup screen. |
| `GEMINI_API_KEY` | Runtime | **Private (Server-only)** | Optional | Enables AI Auto-Blogging & Keyword File Topic Extraction inside `/admin`. Core website, Global Content Explorer, 9 languages, and pre-published British Sports blogs run without it. |

No `VITE_*` build-time secrets are required or used in the frontend.

---

## 4. Production Routes & API Endpoints

- `GET /` and legacy unprefixed routes (`/pricing`, `/channel-list`, `/reviews`, `/devices`, `/iptv-guide`, `/blog/*`, `/free-iptv-trial-uk`, `/faq`, `/contact`, `/admin`) — Permanent `301` redirect into `/iptv-uk/` (preserving query parameters)
- `GET /iptv-uk/` — Serves SEO-hydrated `dist/index.html` (HTTP 200)
- `GET /iptv-uk/pricing`, `/iptv-uk/channel-list`, `/iptv-uk/reviews`, `/iptv-uk/devices`, `/iptv-uk/iptv-guide`, `/iptv-uk/blog`, `/iptv-uk/blog/:slug`, `/iptv-uk/free-iptv-trial-uk`, `/iptv-uk/faq`, `/iptv-uk/contact`, `/iptv-uk/admin` — SPA routes served via Express fallback (`dist/index.html`, HTTP 200)
- `GET /robots.txt`, `/sitemap.xml`, `/rss.xml`, `/reviews-feed.xml`, `/reviews-schema.json` (and `/iptv-uk/*` equivalents) — Technical SEO feeds referencing canonical `/iptv-uk/` URLs
- `GET /iptv-uk/api/health` (and `/api/health`) — Returns `{ "status": "ok", "basePath": "/iptv-uk/", ... }` (HTTP 200)
- `GET /iptv-uk/api/blogs`, `GET /iptv-uk/api/blogs/:slug`, `GET/POST /iptv-uk/api/reviews` — Public blog and customer review endpoints (also aliased under `/api/*`)
- `GET /iptv-uk/api/admin/status`, `POST /iptv-uk/api/admin/setup`, `POST /iptv-uk/api/admin/login`, `POST /iptv-uk/api/admin/logout` — Server-verified Admin Panel authentication (signed Bearer session token)
- **Admin-Locked Endpoints (require `Authorization: Bearer <token>`, return HTTP 401 when unauthenticated):**
  - `GET /iptv-uk/api/admin/dashboard` — Full blog, keyword queue, upload history & scheduler dashboard
  - `POST /iptv-uk/api/blogs/upload-keywords`, `POST /iptv-uk/api/blogs/publish-topic`, `POST /iptv-uk/api/blogs/auto-publish`, `POST /iptv-uk/api/blogs/scheduler`, `DELETE /iptv-uk/api/blogs/:id`
  - `GET /iptv-uk/api/admin/reviews`, `PATCH /iptv-uk/api/admin/reviews/:id/status`, `DELETE /iptv-uk/api/admin/reviews/:id`
- `ALL /iptv-uk/api/*` and `ALL /api/*` (unknown API routes) — Returns JSON `404` (`{ "error": "API endpoint not found" }`) instead of HTML
- Static assets under `/iptv-uk/assets/*`, `/iptv-uk/data/catalog/*`, `/iptv-uk/site.webmanifest` — Served directly from `dist/` (or `frontend-dist/`)
