# Karan — Estrategia LinkedIn (Wasilda)

Single-page landing/pitch site built with React 19 + Vite + Tailwind 4.
This is a **standalone, portable** version: no platform-specific runtime, no
embedded secrets. You own it and can edit + redeploy freely.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Publishing to GitHub Pages (one-time setup)

1. Create a new repository on GitHub (e.g. `karan-linkedin-strategy`).
2. From this folder, push the code:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and deploys
   automatically. Your site goes live at
   `https://<your-username>.github.io/<your-repo>/`.

## Editing & redeploying

Edit any file, then:

```bash
git add .
git commit -m "Update copy"
git push
```

Every push to `main` triggers an automatic rebuild and redeploy. That's it.

## Editing the content

All page content (Spanish copy, stats, deliverables, the lead form) lives in
**`client/src/pages/Home.tsx`**. Global colors/theme are in
`client/src/index.css`.

## Custom domain (optional)

Add a `CNAME` file to `client/public/` containing your domain (e.g.
`karan.example.com`), point your DNS at GitHub Pages, then set the domain under
Settings → Pages.

## Notes

- The lead form is front-end only (shows a success toast). To capture real
  leads, wire it to a form service (Formspree, Getform) or an email/CRM endpoint.
- The 3 hero/background images currently load from Manus's CDN
  (`d2xsxph8kpxj0f.cloudfront.net`, referenced in `Home.tsx`). They render fine,
  but for full independence, save local copies into `client/src/assets/`, import
  them in `Home.tsx`, and replace the URLs.
