# Melbourne Temporary Staffing Guide (Next.js on Vercel)

A single, fully server-rendered SEO article page. Crawlers receive real HTML
(title, meta, canonical, Open Graph, JSON-LD) with no JavaScript required.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy: GitHub -> Vercel

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

1. Go to https://vercel.com/new and import the GitHub repository.
2. Framework preset is detected automatically (Next.js). Click **Deploy**.
3. Every `git push` to `main` redeploys automatically; other branches get preview URLs.

### Custom domain (important for SEO)

1. Vercel > Project > Settings > Domains > add your domain and follow the DNS steps.
2. Vercel > Project > Settings > Environment Variables > add
   `NEXT_PUBLIC_SITE_URL = https://your-domain.com.au` (no trailing slash), then redeploy.
   This makes the canonical URL, sitemap, robots, Open Graph and schema use your domain.
3. Add the site in Google Search Console and submit `https://your-domain.com.au/sitemap.xml`.

## Where to edit things

| What | File |
| --- | --- |
| URL, dates, title, description, partner link, rel attribute, disclosure, hero image, author | `lib/site.js` |
| Article body | `app/page.js` |
| FAQ (also feeds FAQPage schema) | `lib/faq.js` |
| Colours / typography | `app/globals.css` |
| Image host allow-list, security headers | `next.config.mjs` |

Generated automatically: `/sitemap.xml`, `/robots.txt`, `/llms.txt`.

## Before you publish

- Update `DATE_MODIFIED` in `lib/site.js` whenever you change the content.
- Set `AUTHOR_NAME` to a real author if there is one (it is omitted otherwise).
- Check the link `rel` in `lib/site.js` (`PARTNER.rel`) and extend `DISCLOSURE` to state any
  real relationship with the linked company.
- Re-verify the legal statements against the sources listed at the bottom of the page.
  Laws and penalty amounts change.
