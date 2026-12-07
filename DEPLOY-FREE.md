# Free, permanent hosting — step-by-step

This portfolio is **100% frontend-only**: no backend calls, no database, no sign-in, no API keys.
Verified by scanning the source: nothing in the app calls `/api`, axios, or any server.
That means every part of it works on any free static host, unchanged.

The only external things it loads are Google Fonts and the three Agentic Angels images
(public URLs on Emergent's asset CDN — they open for anyone, no Emergent account needed).

Only the `frontend/` folder matters for hosting. The `backend/` folder can stay untouched
in the repo; no host will run it.

---

## Route A — GitHub Pages (fully free, auto-redeploys on every change)

1. Get this code into a GitHub repository you own (one-time step — see "Getting the code out" below).
2. On GitHub: repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or click **Run workflow** on the Actions tab). In ~2–3 minutes the site is live at
   `https://<your-username>.github.io/<repo-name>/` — permanently, free, 24/7, no Emergent account needed.
4. Every future push to `main` redeploys automatically (workflow already included at
   `.github/workflows/deploy-pages.yml`).

## Route B — Netlify free tier (drag-and-drop, ~5 minutes)

1. Push/download the code (see below), then either:
   - connect the repo at app.netlify.com → **Add new site → Import from Git**, or
   - run `cd frontend && yarn install && yarn build` locally and drag the `frontend/build`
     folder onto app.netlify.com's deploy drop zone.
2. `netlify.toml` (already in this project) sets the build command and output.
3. Live at `https://<name>.netlify.app` — free tier, 24/7.

## Route C — Vercel free tier

1. Import the repo at vercel.com → **Add New → Project**. `vercel.json` (already included) points
   Vercel at `frontend/` and the right build command.
2. Deploy. Live at `https://<name>.vercel.app` — free hobby tier, 24/7.

---

## Getting the code out (free plan)

- If the **Code** button appears in the top toolbar, you can view/copy every file manually.
- The easiest one-tap route: connect your GitHub account to Emergent and the agent pushes
  this exact project to a new repo of yours — then Routes A/B/C all work.

## Things NOT needed on the free host

- No environment variables, secrets or API keys — none are used.
- No database or backend service.
- Custom domain (e.g. richardspencerbest.com) is optional and paid; the free
  `github.io` / `netlify.app` / `vercel.app` URLs are permanent otherwise.

## What changes vs. the Emergent preview

Nothing. Same build, same design, same behaviour. The preview link here goes to sleep after
~30 minutes of inactivity; the free host URLs above do not.
