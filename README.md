# Dhruv Joshi — Portfolio Website

A fast, lightweight, single-page dark-mode portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No build step required.

**Portfolio URL:** https://dhruvj9.github.io

## Structure
- `index.html` — Single-page layout (Hero, Experience, Projects, Skills, Education & Credentials, Contact)
- `styles.css` — Design tokens (`#0a0a0c` background, `#131318` cards, electric blue `#3b82f6` accent), responsive breakpoints, and subtle motion
- `script.js` — Sticky navbar state, mobile drawer menu, active section scroll indicator, reveal animations, and one-click email copy

## Before Deploying
1. Confirm the Google Drive resume link in `index.html` (`#hero-download-resume`) has sharing set to **Anyone with the link can view**.

## Deploying

### GitHub Pages (`https://dhruvj9.github.io`)
1. Create or open the repository `Dhruvj9/Dhruvj9.github.io` on GitHub.
2. Push this folder's contents to the root of the `main` branch.
3. Go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, select `main` / `/ (root)`, and save.

### Vercel
1. Import the repository on Vercel (or run `npx vercel` inside this directory).
2. Leave Framework Preset as **Other** (no build command needed) and deploy.
