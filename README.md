# Zoo Group Holdings: corporate website

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind · Framer Motion · Lucide.

## Run
```
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Where to edit content (no code changes to layouts needed)
| What | File |
|---|---|
| Company text, contact, socials, address, nav | `src/config/site.ts` |
| Businesses (add / archive / reorder / website URL / logo) | `src/content/businesses.ts` |
| Articles (draft/published, featured, category) | `src/content/articles.ts` |
| Leadership (add only verified people) | `src/content/leadership.ts` |
| Job and internship listings | `src/content/careers.ts` |
| Logo files | `public/brand/` (replace `zoo-mark.png`, `zoo-logo-full.png`) |

Subsidiary `website` fields are intentionally empty: add a URL only once it is real.

## Enquiries
All forms post to `/api/enquiry`: server-side zod validation, same-origin (CSRF) check, honeypot + timing
spam checks, per-IP rate limit, CV magic-byte validation (PDF/DOC/DOCX, 5MB). Delivery uses Resend:
set `RESEND_API_KEY` and verify your sending domain. Without a key, production returns a clear
"email us directly" error rather than silently dropping messages.

## Before launch
- Legal review of `/privacy` and `/terms` (Kenya Data Protection Act, 2019; ODPC registration).
- Add real leadership, photographs, and verified subsidiary URLs.
- Replace the in-memory rate limiter with Redis/Upstash if running multiple instances.
- Deploy (e.g. Vercel), set env vars, attach `zoogroupholdings.co.ke`, submit `/sitemap.xml`.
- Consider Sanity if non-developers need to edit content (the typed content files map 1:1 to schemas).
