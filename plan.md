# Portfolio Website Plan

## Project Overview
Simple one-page portfolio website for a young web designer offering static websites.

**Tech Stack:**
- Eleventy (11ty)
- Tailwind CSS
- Image optimization: `@11ty/eleventy-img`
- GitHub Actions (CI + Deploy)
- GitHub Pages
- Custom Domain: static-sample.jewe.net

**Decisions (locked in):**
- Contact: **mailto CTA only** (no form backend)
- Analytics: **none**
- GitHub Pages target: **User page** (repo like `USERNAME.github.io`)
- SEO: **baseline SEO + social cards**

---

## 1. Goals

- Clean, modern, minimal design
- Fast loading (static-first)
- Mobile-first responsive layout
- Clear call-to-action ("Get a Website")
- Easy to maintain (Markdown content)
- Baseline SEO + social sharing preview
- Optimized images (responsive + modern formats)

---

## 2. Site Structure (Onepager)

1. Hero
   - Name
   - Tagline
   - CTA button

2. About
   - Short intro
   - Skills

3. Services
   - Static websites
   - Landing pages
   - Portfolio sites
   - Pricing hint

4. Process
   - Discuss → Design → Build → Launch

5. Portfolio
   - 2–3 sample projects

6. Contact
   - Email (`mailto:` link)
   - No contact form backend

7. Footer
   - Copyright
   - Social links

---

## 3. Project Structure

portfolio-site/
├── src/
│   ├── _includes/
│   │   └── layout.njk
│   ├── _data/
│   │   └── site.json
│   ├── index.md
│   └── styles.css
├── .eleventy.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .github/
│   └── workflows/
│       └── deploy.yml
└── plan.md

Notes:
- Prefer driving the onepager content (skills/services/process/portfolio/socials) from `src/_data/site.json` and render via Nunjucks loops.
- Store original portfolio screenshots in `src/assets/` (or similar) and generate responsive variants via `@11ty/eleventy-img`.

---

## 4. Deployment

- Use the **official GitHub Pages Actions workflow** (recommended):
  - Trigger: push to `main`
  - Build: Tailwind CSS + Eleventy
  - Deploy: `actions/upload-pages-artifact` + `actions/deploy-pages`
  - Avoid pushing a `gh-pages` branch manually

**User page notes:**
- If this is a user page, the repo is typically `USERNAME.github.io` and deploys at the site root.
- With a custom domain, add a `CNAME` file containing `static-sample.jewe.net` and configure DNS accordingly.

---

## 5. SEO Checklist (baseline)
- Unique `<title>` + meta description
- Canonical URL
- OpenGraph + Twitter cards
- Favicon + `manifest.webmanifest` (optional)
- `sitemap.xml` + `robots.txt`

## 6. Image Optimization
- Use `@11ty/eleventy-img` to generate responsive images (e.g., `avif`, `webp`, fallback `jpeg/png`)
- Lazy-load portfolio images, include width/height to prevent layout shift
- Prefer `decoding="async"` and `loading="lazy"`

## 7. Success Criteria
- `npm run build` produces `_site/` with:
  - single minified CSS output
  - correct meta tags and social cards
  - optimized portfolio images
- GitHub Actions deploys successfully on push to `main`
- Site loads via **static-sample.jewe.net** (custom domain)