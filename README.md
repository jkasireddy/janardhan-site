# Janardhan Reddy Kasireddy — personal technical site

A minimal Astro 7 blog for technical writing, open-source work, and professional presence.

## What is included

- Home, Writing, Open Source, About, and 404 pages
- Markdown blog powered by Astro content collections
- RSS feed at `/rss.xml`
- Sitemap via `@astrojs/sitemap`
- Generated `robots.txt`
- Canonical URLs and Open Graph/Twitter metadata
- Responsive layout
- Light/dark theme toggle
- Two starter technical articles
- Static output suitable for Cloudflare Pages

## 1. Install and run locally

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Then open the local URL Astro prints in your terminal.

Build before publishing:

```bash
npm run build
npm run preview
```

## 2. Set your domain

The default site URL in `astro.config.mjs` is:

```text
https://janardhankasireddy.com
```

If you choose another domain, either replace that value or set a Cloudflare Pages environment variable:

```text
SITE_URL=https://yourdomain.com
```

## 3. Create the GitHub repository

Suggested repository name:

```text
janardhan-site
```

From this folder:

```bash
git init
git add .
git commit -m "Initial personal site"
git branch -M main
git remote add origin https://github.com/jkasireddy/janardhan-site.git
git push -u origin main
```

Create the empty GitHub repository first. Do not initialize it with a README because this project already contains one.

## 4. Deploy to Cloudflare Pages

In Cloudflare:

1. Go to **Workers & Pages**.
2. Choose **Create application** → **Pages** → **Import an existing Git repository**.
3. Select `jkasireddy/janardhan-site`.
4. Production branch: `main`.
5. Build command: `npm run build`.
6. Build output directory: `dist`.
7. Add `SITE_URL` as an environment variable if your domain differs from the default.
8. Deploy.

Cloudflare will give you a temporary `*.pages.dev` URL.

## 5. Connect your custom domain

In the deployed Pages project:

1. Open **Custom domains**.
2. Choose **Set up a domain**.
3. Enter the domain.
4. Follow Cloudflare's DNS/nameserver instructions.

For an apex domain such as `example.com`, Cloudflare Pages requires the domain to be a Cloudflare zone and its nameservers to point to Cloudflare.

## 6. Publish a new article

Create a new Markdown file in:

```text
src/data/blog/
```

Example:

```markdown
---
title: "Understanding Nested Statistics in Apache Iceberg"
description: "What nested metrics enable and how inferred limits prevent unbounded metadata growth."
pubDate: 2026-09-01
tags: ["Apache Iceberg", "Open Source", "Data Engineering"]
featured: false
draft: false
---

Your article starts here.
```

Commit and push. Cloudflare Pages will rebuild automatically.

## Before your first public launch

- Read and edit both starter articles in `src/data/blog/` so every sentence reflects your own experience and wording.
- Keep employer/client-specific details, private schemas, source code, metrics, screenshots, and nonpublic architecture out of public posts.
- Replace or expand the About page with the biography you want public.
- Add LinkedIn only if you want it publicly linked.
- Verify the status of open-source PRs before changing wording from “Open PR” to “Contributor” or “Merged contribution.”
- After the custom domain is live, add the site to Google Search Console and submit `/sitemap-index.xml`.
