# CodeForge Growth, SEO & Analytics Playbook

Internal reference applying micro-influencer partnerships, marketing psychology, technical SEO, and privacy-first analytics to attract online shop owners and local business owners.

## Positioning Summary

- **Audience:** Online shop owners (fashion, gadgets, cafes, beauty) and local service businesses (clinics, gyms, studios).
- **Core Promise:** Fast, modern, mobile-first websites with transparent one-time build packages (`/packages`: `$59.99` to `$249.99`), hosting setup, `2 to 6-month` bug-fix warranty, and optional Care Packages (`/#care-packages`: `$10/mo` to `$45/3mo`).
- **Contact Channels:** Telegram (`@Mingstar01`) and Email (`codeforgestar@gmail.com`). Live canonical domain: `https://codeforgestar.site`.

## SEO & Analytics Setup Checklist

1. **Google Search Console:** Verify `https://codeforgestar.site` and submit `https://codeforgestar.site/sitemap.xml` (19 indexed routes).
2. **Vercel Web Analytics (cookieless, zero banner):** Enable **Analytics** in the Vercel dashboard for `codeforgewebsite` (if installing `@vercel/analytics`, also allow `https://va.vercel-scripts.com` in `vercel.json` CSP `script-src` and `connect-src`).
3. **Attribution (UTM tags):** Use consistent UTMs on every external campaign link:
   - Reels / TikTok bio: `https://codeforgestar.site/packages?utm_source=tiktok&utm_medium=social&utm_campaign=build_packages`
   - Telegram channel sponsor: `https://codeforgestar.site/packages?utm_source=telegram&utm_medium=creator&utm_campaign=channel_<name>`
   - Facebook post: `https://codeforgestar.site/insights/why-dms-alone-cost-late-night-sales?utm_source=facebook&utm_medium=social`
4. **Track weekly KPIs:** Unique visitors to `/packages`, clicks to Telegram `@Mingstar01` (log which plan appears in the prefilled chat), and closed builds by tier (`Launch` / `Growth` / `Business` / `Flagship`).

## Micro-Influencer & Partner Ideas

- **Local Business Telegram Channels (Nano/Micro):** Run a disclosed sponsored teardown post ("Before: DM replies buried / After: clean `.com` catalog with one-tap Telegram order") linking to `/packages`.
- **Short Reels / TikTok Build Breakdowns:** Record a 15-second screen capture showing a real project from `/work` and state what `$99.99` Growth actually includes (`.com`, 1-month hosting, 2-month warranty).
- **Photographer / FB Ad Manager Cross-Referrals:** Share a ready-to-forward `/packages` link card with local product photographers and social media managers whose clients need a storefront before running ads.

## Repeatable Monthly Marketing Loop

1. **Cadence:** Monthly (review Telegram inquiries weekly).
2. **Loop body:**
   - Replace one showcase entry in `src/data/projects.ts` with a newly launched client project (with permission) and add its slug to `public/sitemap.xml`.
   - Publish one practical EN/KH/CN article in `src/data/articles.ts` answering a real buyer objection, then add its slug to `public/sitemap.xml`.
   - Repurpose takeaways into 1 Facebook post + 1 short Telegram post linking straight to `/insights/:slug` or `/packages`.
3. **Self-check:** Zero fabricated metrics, accurate EN/KH/CN CTA labels, `npm run build` green, and `npm audit` clean.
4. **Stop condition:** Pause promotional pushes when active project queue reaches capacity.
