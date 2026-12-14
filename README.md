# Студио Лале — landing page with online booking

A demo site for a fictional hair and nail salon in Burgas, Bulgaria. One page: services and prices, photos, reviews, FAQ, map, and a booking form connected to [booking-api](https://github.com/koliader/booking-api).

![Hero section](docs/screenshot.png)

The salon, address and phone number are made up. With an API configured the form makes real bookings.

## Stack

- [Astro](https://astro.build) 7, static output, no client framework. The only JavaScript is the booking form, the polish colour picker and the mobile booking button.
- Plain CSS with custom properties: one shape scale, three surfaces, one accent colour.
- Lora (headings) and Manrope (text) from [Fontsource](https://fontsource.org), self-hosted. Both draw Bulgarian letterforms when the page has `lang="bg"`.
- Map: OpenStreetMap embed, no API key.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in ./dist
npm run preview    # serve the build locally
```

## How the booking form works

`src/components/BookingForm.astro` talks to booking-api at `PUBLIC_API_URL`:

| Request | Used for |
| :-- | :-- |
| `GET /services`, `GET /masters` | The service and master lists |
| `GET /slots?service_id&master_id&date` | Free start times for the chosen day |
| `POST /bookings` | `{ "service_id", "master_id", "starts_at", "name", "phone", "comment" }` |

- `starts_at` is sent exactly as `/slots` returned it. Times and the earliest selectable day follow `Europe/Sofia`.
- A taken slot (409) reloads the list and keeps what was typed; the rate limit (429) asks to try later; if the API is unreachable the form shows the phone number.
- The free server sleeps when idle. Reads are repeated for up to two minutes while it wakes up, and the form says so; a booking is sent only once.
- With an API the form says that the salon is fictional and asks for made-up details.
- With `PUBLIC_API_URL` empty (the default) the form is disabled, says it is a demo and sends nothing.
- The price list in the Services section is static (`src/data/services.ts`); the form's options come from the API.

Copy `.env.example` to `.env` and set the address, without a trailing slash:

```sh
cp .env.example .env
```

`PUBLIC_` variables are compiled into the page, so never put a secret in this one. The API must list the site's origin in `CORS_ORIGINS`.

## Where to change things

| What | File |
| :-- | :-- |
| Colours, radii, spacing, fonts | `src/styles/global.css` |
| Services and prices | `src/data/services.ts` |
| Reasons, reviews, FAQ, gallery, phone | `src/data/content.ts` |
| Sections | `src/components/*.astro` |

Images are referenced through `asset()` in `src/data/url.ts`, so the site works at the domain root and under a sub-path.

## Deploy

Every push to `main` builds and publishes the site to GitHub Pages (`.github/workflows/deploy.yml`). Pages serves it under `/salon-demo/`, which is why the workflow sets `ASTRO_BASE=/salon-demo`.

To connect the published site to the API, add a repository variable named `PUBLIC_API_URL` (an `https://` address) under Settings → Secrets and variables → Actions → Variables.

On Cloudflare Pages or Netlify, deploy from the repository with build command `npm run build` and output directory `dist`, and leave `ASTRO_BASE` unset.

## Photo credits

Photos are from [Pexels](https://www.pexels.com) (free to use):
[4969835](https://www.pexels.com/photo/modern-hairdressing-salon-interior-with-comfy-chairs-and-big-mirrors-4969835/),
[3993453](https://www.pexels.com/photo/woman-having-a-haircut-3993453/),
[4677845](https://www.pexels.com/photo/a-person-getting-a-nail-polish-4677845/),
[7750098](https://www.pexels.com/photo/photo-of-the-interior-of-a-salon-7750098/).
