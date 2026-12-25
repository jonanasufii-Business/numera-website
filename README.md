# numera-business.com — marketing website

The official public website for **Numera**. It introduces the product, demonstrates it with interactive illustrative previews, and collects demo requests and company applications.

This project is **independent** of the Numera application (`app.numera-business.com`) and admin dashboard (`admin.numera-business.com`). It never reads or writes business records, has no database of its own, and never handles application authentication.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # defaults run forms in safe mock mode
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

Requires Node.js 20.9 or newer (built and tested on Node 22).

---

## Stack and structure

- **Next.js 16 (App Router) + TypeScript**, React 19
- Plain CSS with design tokens (`app/globals.css`) and CSS Modules per component; no UI framework
- **Zod** for shared client + server validation
- Self-hosted fonts via Fontsource (no requests to Google): **Manrope** (headings) and **Inter** (text and product UI). Both include Latin Extended (Albanian ë, ç) and Cyrillic (Macedonian). Heading weight and tracking are tokens (`--display-weight`, `--display-tracking`) in `app/globals.css`
- No animation libraries: CSS transitions, one CSS scroll-driven animation, and the native View Transitions API, all disabled under `prefers-reduced-motion`

```
app/                    Pages (App Router), API routes, SEO files
  api/demo-request      POST → validated → forwarded
  api/application       POST (multipart, optional logo) → validated → forwarded
  api/contact           POST → validated → forwarded
  sitemap.ts robots.ts opengraph-image.tsx icon.png apple-icon.png
components/
  layout/               Header (responsive nav), footer, logo
  home/                 Homepage sections and interactive demos
  product/              AppFrame + illustrative module screens (HTML, not images)
  forms/                Field primitives, demo/application/contact forms
  ui/                   Page header, CTA band, error boundary, legal template
content/demo-data.ts    ALL illustrative demo data (invented)
lib/
  config.ts             Environment-based configuration
  i18n/                 Locale config + dictionaries (en today; sq, mk prepared)
  submissions/          Integration layer (schema, client, server, handler)
  smart-ordering.ts     Simplified, illustrative replenishment logic for the demo
  analytics.ts          Privacy-friendly analytics hook (off by default)
```

### Design system

| Token | Value | Use |
| --- | --- | --- |
| Ivory | `#F8F6F1` | Page background |
| Sand | `#EFE8DC` | Alternate sections |
| Beige | `#E8DDCC` | Fills, inactive states |
| Champagne | `#C9AD86` | Lines, "the ribbon", large display only (2.0:1 on ivory, never small text) |
| Bronze | `#96734D` | Icons, charts, large text only (4.0:1) |
| Bronze deep | `#6E5032` | Links and small accent text (6.8:1) |
| Charcoal | `#1D1D1B` | Text, primary buttons, dark sections (15.6:1) |
| Text 2 / Text 3 | `#5C574F` / `#6B665C` | Secondary / caption text (6.6:1 / 5.3:1) |

Type scale (classic): 13 · 14 · 17 · 18–21 · 28–48 · 40–84 px. Radii follow hierarchy: frames 18px, cards 12px, controls 10px, chips fully round.

The signature motif is **the ribbon**, a thin champagne/bronze line taken from the folded N in the logo. It connects the stages in "Follow one order" and appears sparingly elsewhere.

---

## Environment variables

See `.env.example`. Summary:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | public | Address of the Numera application, not linked from the site at the moment (`https://app.numera-business.com`) |
| `NEXT_PUBLIC_DEMO_URL` | public | Live demo that `/demo` redirects to (`https://demo.numera-business.com`). The "book a walkthrough" form is at `/walkthrough` |
| `NEXT_PUBLIC_SITE_ENV` | public | `production` enables indexing; anything else = `noindex` + `Disallow: /` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | public | Address shown on the site (placeholder `hello@numera-business.com`) |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | public | `plausible` or empty (off) |
| `NEXT_PUBLIC_SMART_ORDERING_IS_AI` | public | `true` switches Smart Ordering copy to "AI-powered". **Only enable once confirmed.** |
| `NUMERA_SUBMISSIONS_API_URL` | server | Base URL of the secure submission API from the app backend |
| `NUMERA_SUBMISSIONS_API_KEY` | server | Server-to-server credential. Never a Supabase service-role key |
| `NUMERA_FORMS_MODE` | server | `mock` = forms work locally without sending. Ignored in production |

`NEXT_PUBLIC_*` values are inlined at **build time**: set them before `npm run build`.

---

## Where form submissions go

| Setting present | Destination |
| --- | --- |
| `NUMERA_SUBMISSIONS_API_URL` | The application backend's API (future: applications appear in admin.numera-business.com) |
| `NUMERA_SUPABASE_URL` + `NUMERA_SUPABASE_KEY` | The website's own Supabase table `website_submissions` (current setup) |
| `NUMERA_FORMS_MODE=mock` (non-production only) | Nothing is stored; the form shows a "preview only" notice |

With `RESEND_API_KEY` + `NOTIFY_EMAIL` set, an email notification is also sent after each saved submission (reply goes straight to the visitor).

**Supabase** (project `numera-website`, ref `suopttbxljotiruincwa`): run `supabase/schema.sql` once in the SQL editor. The website uses the public anon/publishable key, which row-level security limits to inserting rows and uploading logos into the private `application-logos` bucket. It cannot read anything back. View and manage submissions in **Table Editor → website_submissions**; update `status` (`new → contacted / in-review → approved / rejected / archived`) and `notes` there. Logos are under **Storage → application-logos**, in a folder named after the submission id.

## Form submissions: integration layer

```
Browser form ──► /api/<form> (this site) ──► NUMERA_SUBMISSIONS_API_URL/<endpoint>
   (zod)            (zod again, honeypot,        (application backend:
                     rate limit, logo checks)     stores + reviews applications)
```

- The browser only ever talks to this site's own routes. Credentials stay server-side.
- Expected endpoints (edit `ENDPOINTS` in `lib/submissions/server.ts` if the final contract differs):
  - `POST /demo-requests`: JSON
  - `POST /applications`: multipart/form-data, fields + optional `logo` (PNG/JPG/WebP ≤ 2 MB); `features` sent as a JSON array string
  - `POST /contact-messages`: JSON
  - Success: any 2xx, optionally `{ "reference": "..." }`
- Field names are defined once in `lib/submissions/schema.ts`; that file *is* the contract.
- **Behaviour by mode**
  - API configured → forwards; success only if the API returns 2xx.
  - Not configured + `NUMERA_FORMS_MODE=mock` + non-production → accepted locally, **nothing sent**, and the UI shows a clear "Development preview: nothing was sent" banner.
  - Not configured in production → HTTP 503; the UI tells the visitor to email instead. **Production never fakes success.**
- No second database is created. Applications live only in the application backend.
- Spam: hidden honeypot field + best-effort in-memory rate limit (5 per 10 min per IP per instance). Add your host's WAF/rate limiting for real protection.

---

## Deployment

The site is a standard Next.js app with three server routes. Recommended: **Vercel** (zero config) or any Node host.

### Vercel
1. Import the repository. Framework: Next.js (auto-detected).
2. Set environment variables for **Production**: `NEXT_PUBLIC_SITE_ENV=production`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NUMERA_SUBMISSIONS_API_URL`, `NUMERA_SUBMISSIONS_API_KEY`.
3. For **Preview** deployments, leave `NEXT_PUBLIC_SITE_ENV` unset (keeps them out of search engines) and set `NUMERA_FORMS_MODE=mock` or point to a staging API.
4. Add domains `numera-business.com` and `www.numera-business.com` (redirect `www` → apex).

### Any Node host / Docker
```bash
npm ci && npm run build
PORT=3000 npm start
```
Put it behind HTTPS (nginx, Caddy or a load balancer) and forward `X-Forwarded-For` so rate limiting sees real IPs.

### DNS
- `numera-business.com` → this website
- `app.numera-business.com` → existing application (unchanged)
- `admin.numera-business.com` → admin dashboard (unchanged)

### Before going live
- [ ] Replace legal placeholders (`/privacy`, `/terms`) with approved text
- [ ] Confirm the public contact email
- [ ] Connect `NUMERA_SUBMISSIONS_API_URL` and test each form against staging
- [ ] Decide on `NEXT_PUBLIC_SMART_ORDERING_IS_AI`
- [ ] Native-speaker review of Albanian/Macedonian labels (see below)
- [ ] Set `NEXT_PUBLIC_SITE_ENV=production` and verify `/robots.txt` and `/sitemap.xml`
- [ ] Run Lighthouse on mobile; check the Open Graph image at `/opengraph-image`

---

## Internationalisation

The site is in English, with one landing page each in Albanian (`/sq`) and Macedonian (`/mk`); their copy is in `content/landing.ts` and needs native-speaker review. The three homepages point to each other with `hreflang` (`homeLanguages` in `lib/seo.ts`). Shared UI strings (navigation, footer, CTAs, form messages) live in `lib/i18n/dictionaries/en.ts`. To translate the whole site: add `sq.ts` / `mk.ts` with the same shape, move page body copy from components into dictionaries, and add an `app/[locale]` segment. Fonts already cover both scripts.

## Search engines

The main address is `https://www.numera-business.com` (`siteUrl` in `lib/config.ts`); the version without www redirects to it. Every page sets its title, description, canonical and social tags through `pageMetadata` (`lib/seo.ts`). When you add a page, also list it in `sitemapPages` (`lib/site.ts`), and change its `updated` date when its content changes.

---

## Mock data, assumptions and unfinished integrations

**Illustrative (invented) content**: all clearly labelled "Illustrative data" on screen
- Everything in `content/demo-data.ts`: products, customers (e.g. "Dita Ceramics", "Arben Construction"), suppliers ("Kerama Import", "AquaLine", "BuildChem"), document numbers, amounts, weekly sales
- Hero activity replay, "Follow one order" figures, Ask Numera answers, the 40-product stock health map
- **Smart Ordering demo logic** (`lib/smart-ordering.ts`) is a simplified formula for explanation only: `daily sales × (delivery days + coverage days) + reserved − on hand`, rounded up to pack size, with a +30% "busy season" toggle. The real engine may differ.
- EUR→MKD uses a fixed illustrative rate (61.5).

**Unfinished integrations**
- Submission API: not connected; mock mode only until the backend provides the contract
- Analytics: hook ready, provider not chosen
- Legal pages: placeholders, clearly marked as needing legal approval

**Product claims to verify with the app team** (phrased conservatively, but please confirm)
- Global search covers products, customers, suppliers and documents
- Notifications/reminders exist for operational events (copy says "operational reminders")
- Price lists, discounts and pricing rules
- Proforma invoices, dispatch notes, partial deliveries, advances deducted on invoice
- Data import from spreadsheets
- Whether Smart Ordering uses an AI/forecasting model (copy currently says "smart / data-driven")

**Features deliberately described as "In preparation"** (Platform page): separate company workspaces, company branding on documents, guided onboarding.

**Translations needing native review**: the Albanian and Macedonian invoice labels in `components/home/LocalByDefault.tsx`.

**No pricing page.** Add one only when real pricing exists.

---

## Real assets still needed

1. **Product screenshots** (1x and 2x, real UI with demo data, no customer records): dashboard, inventory list + product detail, customer timeline, offer → invoice, reservation, delivery plan + dispatch note PDF, supplier view, finance/expenses report, Smart Ordering screen. The HTML previews can stay as interactive layers; screenshots fit the Features page and press use.
2. **Logo files**: vector (SVG) versions of the wordmark and N mark, plus a monochrome/one-colour version for small sizes and dark backgrounds. (PNG versions supplied are in `public/brand/`.)
3. **Favicon** from vector source (current icon is derived from the PNG mark).
4. **Open Graph image** approval (generated at `/opengraph-image`; replace with a designed 1200×630 if preferred).
5. **Photography of Number 1** (showroom, warehouse, deliveries), real and unstaged, for the About page, if desired.
6. **Company details** for legal pages and the footer: legal name, address, registration number.
7. **Confirmed contact email** and any phone number to publish.
