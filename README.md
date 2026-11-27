# ClientTales website

The marketing website and blog for **clienttales.com**, built with [Astro](https://astro.build) and [TinaCMS](https://tina.io).

- **Website:** `clienttales.com` (this repo, hosted on Hostinger)
- **Blog:** `clienttales.com/blog/` (posts are Markdown files, edited in TinaCMS at `/admin/`)
- **App:** `app.clienttales.com` (separate repo, on the DigitalOcean Droplet)

## What's inside

```
src/
  layouts/Layout.astro      ← <head>, SEO tags, schema (JSON-LD), header + footer
  components/Header.astro   ← top bar + navigation with dropdowns
  components/Footer.astro
  pages/                    ← one file per page; the file name is the URL
    index.astro             → /
    features.astro          → /features/
    widgets.astro, case-studies.astro, agencies.astro, use-cases.astro,
    pricing.astro, compare.astro, about.astro, contact.astro,
    testimonial-questions.astro, privacy/terms/refunds (placeholders), 404.astro
    blog/index.astro        → /blog/  (lists posts automatically)
    blog/[slug].astro       → /blog/<post>/  (post template)
  content/blog/*.md         ← blog posts (edited by TinaCMS)
  content.config.ts         ← blog post fields
  styles/global.css         ← all site styles
public/
  assets/                   ← logo, social image (og-image.png), site.js
  robots.txt, favicon.png
tina/config.ts              ← TinaCMS editor setup (fields match content.config.ts)
scripts/build.mjs           ← production build (skips /admin safely if Tina keys are missing)
```

## Run it on your computer

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev          # website + TinaCMS editor at http://localhost:4321/admin/
npm run dev:site     # website only
npm run build        # production build into dist/
npm run preview      # serve the production build locally
```

`npm run dev` runs TinaCMS in local mode: posts you edit at `/admin/` are saved straight to `src/content/blog/` on your computer. No account needed.

## Go live: one-time setup

### 1. Put the code on GitHub
Create a new private repo (for example `clienttales-website`) and push this folder to the `main` branch.

### 2. Connect TinaCMS (free plan, up to 2 editors)
1. Sign in at [app.tina.io](https://app.tina.io) with GitHub.
2. Create a project and choose this repo. Site URL: `https://clienttales.com`.
3. Copy the **Client ID** and create a **read-only token**.
4. Add your editors (you + one writer) under *Users*.

### 3. Deploy on Hostinger (Business or Cloud plan)
1. hPanel → **Websites** → **Add website** → **Node.js web app** → **Import Git repository**.
2. Connect GitHub and pick this repo, branch `main`.
3. Settings:
   - Framework: **Astro** (or Other)
   - Node version: **22**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Start command (only if asked): `npm run start`
4. Environment variables: `TINA_CLIENT_ID`, `TINA_TOKEN`, `GITHUB_BRANCH=main`.
5. Deploy. Every push to `main`, including posts saved in TinaCMS, rebuilds the site in about 1–2 minutes.

**On a lower Hostinger plan** (no Node.js apps): use `.github/workflows/deploy-ftp.yml` instead. It builds on GitHub and uploads `dist/` by FTP. The setup steps are at the top of that file.

### 4. DNS
- `clienttales.com` and `www` → Hostinger (hPanel shows the records)
- `app.clienttales.com` → A record `137.184.77.155` (the app Droplet)

### 5. After launch
- Submit `https://clienttales.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
- Test Home and Pricing in Google's Rich Results Test (FAQ + pricing schema).

## Writing a blog post

1. Go to `https://clienttales.com/admin/` and sign in.
2. **Blog posts → Create new**. Fill in the title (under 60 characters), meta description (120–160), category and the article.
3. Leave **Draft** ticked while you work. Untick it and **Save** to publish. The post appears on `/blog/` after the rebuild.

Posts automatically get a clean URL, a reading time, Article schema, social tags and a place in the sitemap.

## Still to connect

| Item | Where |
| --- | --- |
| Contact form | `src/pages/contact.astro`: send it to a form service or the app's API (currently shows a confirmation only) |
| Newsletter form | `src/pages/blog/index.astro`: connect to Resend or Brevo |
| WhatsApp number | `src/pages/contact.astro`: replace `910000000000` |
| Legal pages | `src/pages/privacy.astro`, `terms.astro`, `refunds.astro`: add reviewed legal text, then remove `noindex` and the sitemap filter in `astro.config.mjs` |
| Example testimonials | Home, Features, Widgets, Agencies, Case studies: replace with real, approved client stories |
| Logo | `public/assets/logo.png`: replace with the final SVG when ready |
