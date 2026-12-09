# Plan: salon-system (salon-demo + booking-api)

**Complexity**: Medium · ~14 h · deadline 14.12.2026
**Repos**: `~/repos/salon-demo` (Astro, started), `~/repos/booking-api` (Go, new)

## Summary
Portfolio pair showing the service "online booking for a small business":
a Bulgarian landing page for a fictional salon whose form creates a real booking
in a small Go API. Later (19–20.12) the form also goes through an n8n + AI flow
(`lead-flow`) to Telegram/Sheets. Audience: local businesses (site) and web agencies (backend).

## Decision: Astro, not Next.js
- The site is one static page + one form. Astro ships zero JS by default, builds to
  plain HTML, deploys free anywhere (Cloudflare Pages / Netlify / GitHub Pages).
- Learning cost is ~1–2 h for someone who knows React/Next:
  `.astro` = frontmatter (`---` server code) + HTML with JSX-like `{expr}`;
  file-based routing in `src/pages`; components in `src/components`;
  `<script>` tags are bundled TS; `import.meta.env.PUBLIC_*` for public env.
  React components can be dropped in with `npx astro add react` if ever needed.
- FSD is overkill for one page. Use a flat structure: `src/components/`, `src/data/`, `src/pages/`.
- Fallback: if Astro blocks progress for more than ~1 h, the same page goes to
  Next.js with `output: 'export'`; the form logic and the API stay identical.

## Current state (salon-demo)
- `src/pages/index.astro`: everything in one file — hero, services list,
  booking form (POST JSON `{name, phone, service, date: YYYY-MM-DD, comment}`
  to `PUBLIC_LEAD_ENDPOINT`; without it, the form only shows success), address, footer, global CSS.
- Builds (`npm run build`), committed locally, no remote, not viewed in a browser yet.

## Patterns to mirror (booking-api ← tellmi)
| Category | Source | Pattern |
|---|---|---|
| Layout | `tellmi/services/users/internal/{app,config,service,store,transport}` | same folders, smaller |
| Data access | `tellmi/services/users/sqlc.yml` | sqlc v2, pgx/v5, migrations in `internal/store/db/migration`, queries in `.../query`, uuid + timestamptz overrides |
| Migrations | `tellmi/services/users/internal/store/db/migration/000001_init.up.sql` | numbered golang-migrate up/down pairs |
| Errors | `tellmi/pkg/errors/errors.go` | typed domain errors mapped to HTTP codes at the transport layer |
| Config | `tellmi/pkg/config/config.go` | env-based config |
| Tests | `tellmi/services/users/internal/store/db/sqlc/test` | integration tests against a real migrated Postgres |
Copy/adapt the code, do not import tellmi modules (booking-api must stand alone).

## Tasks

### Day 1 (9–10.12) — salon-demo: split + content
1. Split `index.astro` into `src/components/{Hero,Services,BookingForm,Contact}.astro`,
   services data into `src/data/services.ts`, CSS into `src/styles/global.css`.
   **Validate**: `npm run build`, page looks the same.
2. Add: "why us" block (3 points), 2–3 reviews, gallery with 3–4 free photos
   (Unsplash/Pexels, credit in README), Google Maps embed or static map, phone/Viber link.
3. Mobile check at 375 px; Lighthouse ≥ 95 for performance and accessibility.
   **Validate**: `npm run build && npm run preview`, browser devtools.

### Day 2 (11.12) — salon-demo: publish
4. README (what it is, stack, how the form works, screenshot), `.env.example` with `PUBLIC_LEAD_ENDPOINT=`.
5. Create GitHub repo `koliader/salon-demo` (public), push, deploy to Cloudflare Pages or Netlify.
   **Validate**: public URL opens on a phone.

### Day 3 (12.12) — booking-api: core
6. `go mod init github.com/koliader/booking-api`; Gin; Postgres via docker compose.
7. Migration 000001: `services(id, name, duration_min, price_cents)`,
   `masters(id, name)`, `bookings(id, service_id, master_id null, client_name, phone,
   starts_at timestamptz, status ('new'|'confirmed'|'cancelled'), comment, created_at)`.
8. sqlc queries + endpoints:
   - `GET /services`
   - `POST /bookings` (public, validates input, rejects overlapping slot → 409)
   - `GET /bookings?date=` (admin)
   - `PATCH /bookings/:id/status` (admin)
   **Validate**: `go test ./...`, `curl` against compose.

### Day 4 (13.12) — booking-api: quality
9. Admin auth: one JWT login (`POST /auth/login`, admin from env), middleware on admin routes.
10. Free-slot check (`GET /slots?date=&service_id=`) using working hours from config.
11. Tests: overlap rule, validation, handlers (httptest) + one integration test on real Postgres.
12. CORS for the salon-demo origin; rate limit on `POST /bookings`.

### Day 5 (14.12) — booking-api: ship + connect
13. Dockerfile, `docker compose up` runs API + DB + migrations; `openapi.yaml`; README with curl examples.
14. Deploy (Fly.io / Render free tier), set `PUBLIC_LEAD_ENDPOINT` in salon-demo to `POST /bookings`
    (adapt payload: date + time). Pin tellmi, booking-api, salon-demo on the GitHub profile.
    **Validate**: submit the form on the public site → row appears via `GET /bookings`.

## Validation
```bash
# salon-demo
npm run build && npm run preview
# booking-api
go vet ./... && go test ./... && docker compose up --build
curl -X POST localhost:8080/bookings -H 'Content-Type: application/json' -d '{...}'
```

## Risks
| Risk | Likelihood | Mitigation |
|---|---|---|
| Astro unfamiliar, slows Day 1 | Low | 1 h limit, then Next.js static export fallback |
| Free hosting sleeps / needs a card | Medium | Render free tier or keep API local + record video; site stays static |
| Phone/personal data in a public demo | Medium | Label as demo, auto-delete bookings older than 7 days, no real contacts |
| Scope creep (admin UI, payments, SMS) | High | Out of scope; admin = API only until lead-flow |
| 14 h in one week on top of school | Medium | Cut tasks 10 and 12 first; shift dates, do not drop the deploy |

## Out of scope
Admin UI, payments, SMS/Viber notifications (→ lead-flow), multiple languages, CMS.

## Acceptance
- [ ] salon-demo public URL, mobile OK, README
- [ ] booking-api public repo: compose, migrations, sqlc, tests, OpenAPI, README
- [ ] Form on the live site creates a booking in the API
- [ ] 3 repos pinned on the profile
