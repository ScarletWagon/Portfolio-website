# Portfolio v2

Static-ready React + TypeScript + Vite portfolio built with Outkast-inspired color-blocked cards.

## Run Locally

### Prerequisites
- Node.js 20+ (tested on Node `22.14.0`) and `npm`

### Development Server (Live Reload)
```bash
cd portfolio-v2
npm install
npm run dev
```
Open `http://localhost:5173/`.

### Production Build & Local Preview
```bash
npm run build
npm run preview
```
`npm run build` outputs a pure static HTML/CSS/JS bundle into `dist/` (which can be hosted anywhere without Node at runtime).

---

## Host on GitHub Pages

Because this project builds into static HTML/CSS/JS inside `dist/` (with `base: './'` in `vite.config.ts`), it hosts cleanly on GitHub Pages even under a repository subpath like `https://scarletwagon.github.io/<repo-name>/`.

### Option A: Automatic Deployment via GitHub Actions (Recommended)
A workflow file is already included at `.github/workflows/deploy.yml`.

1. Create a new GitHub repository (or push `portfolio-v2/` as the root of your repository) and push to `main`:
   ```bash
   cd portfolio-v2
   git init
   git add .
   git commit -m "Initial portfolio v2"
   git branch -M main
   git remote add origin https://github.com/ScarletWagon/<your-repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will run `npm ci`, run `npm run build`, and publish `./dist` automatically on every push to `main`.

> **Note if migrating your existing `Portfolio-website` repo:** If you want this new site to replace `https://scarletwagon.github.io/Portfolio-website/`, keep `Portfolio-website` backed up on another branch (e.g. `legacy-v1`) or copy the contents of `portfolio-v2/` into that repo root, making sure `.github/workflows/deploy.yml` replaces the old `.github/workflows/static.yml` (which uploaded `.` instead of `./dist`).

### Option B: Upload Built Static Files Only (Zero CI)
If you ever want pure HTML/CSS/JS files like your old setup without GitHub Actions:
1. Run `npm run build`.
2. Deploy the contents of the `dist/` folder directly (for example via `gh-pages` branch or any static host such as Netlify, Cloudflare Pages, or Vercel).

## Update Portfolio Content
All profile text, experience rows, core stack tags, and projects live in `src/data/portfolioData.ts`.
