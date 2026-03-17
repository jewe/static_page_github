# Portfolio Site (Eleventy + Tailwind)

## Commands

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

The output is generated in `_site/`.

## Content editing

- Update site content in `src/_data/site.json` (name, email, services, process, social links, etc.)
- Main page layout/sections are in `src/index.md`.

### Portfolio images

1. Put images under `src/assets/portfolio/` (create the folder if needed)
2. In `src/_data/site.json`, set e.g.

```json
{
  "image": "assets/portfolio/project-1.jpg",
  "imageAlt": "Homepage design for …"
}
```

Images referenced like this are processed by `@11ty/eleventy-img` into responsive variants in `_site/assets/images/`.

## GitHub Pages

- The workflow deploys via the official GitHub Pages Actions.
- Custom domain is configured via `src/CNAME`.
