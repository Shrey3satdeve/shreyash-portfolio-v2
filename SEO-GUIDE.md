# Getting this portfolio on Google

The site already ships with: title/description meta, canonical URL, Open Graph + Twitter cards (`public/og-image.jpg`),
JSON-LD (`WebSite`, `Person`, `ProfessionalService`) in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## 1. Google Search Console (one time, ~10 min)
1. Open https://search.google.com/search-console and sign in.
2. Add property → choose **URL prefix** → `https://shreyash-portfolio-v2.vercel.app/`
3. Verify with **HTML tag**: copy the `<meta name="google-site-verification" ...>` tag, paste it into `index.html`
   where the comment says so, push, wait for Vercel to deploy, then click **Verify**.
   (If you buy a custom domain later, use the **Domain** property + DNS TXT record instead.)
4. Left menu → **Sitemaps** → enter `sitemap.xml` → Submit.
5. Top bar → **URL inspection** → paste the home URL → **Request indexing**.
6. Check back in 3–7 days: Pages report should show the URL as indexed.

## 2. Check the extras
- Rich results / schema: https://search.google.com/test/rich-results (paste the URL)
- Link previews: paste the URL in a LinkedIn post draft or WhatsApp chat to see the OG card
- Speed: https://pagespeed.web.dev (aim for green Core Web Vitals on mobile)

## 3. What actually brings clients (ranking for your name is easy; ranking for services takes links)
- Put this URL in your LinkedIn (Contact info + Featured), GitHub profile, Instagram bio, LeetCode and every project README.
- Create a free **Google Business Profile** as a service-area business ("App developer") if you want local searches.
- A custom domain (e.g. `shreyashsatadeve.com`) looks more professional and ranks better than a `vercel.app` subdomain.
  If you add one, update the URLs in `index.html`, `robots.txt` and `sitemap.xml`.
- Add a real case study per project (problem → what you built → result) — more indexable content = more search queries you can show up for.
- When you change content, update `<lastmod>` in `public/sitemap.xml`.

## 4. Case studies
Each project has its own indexable page (`/work/medz`, `/work/greyadz`, `/work/skillify`) with its own title,
description and canonical tags, pre-rendered at build time (`vite.config.ts`). They are listed in `sitemap.xml`;
after deploying, resubmit the sitemap in Search Console. Project text lives in `src/data/projects.ts`.

## 5. AI chat ("Ask AI about me")
The widget calls `/api/chat` (a Vercel Function in `api/chat.ts`). To switch it on:
1. Create an API key at https://platform.claude.com (Settings → API keys) and set a monthly spend limit there.
2. Vercel → your project → Settings → Environment Variables → add `ANTHROPIC_API_KEY` (Production + Preview).
3. Redeploy. Without the variable the widget simply says it is offline and offers the email button.
The key stays on the server; it is never sent to the browser. Consider a Vercel Firewall rate-limit rule on `/api/chat`
so nobody can run up your bill.
