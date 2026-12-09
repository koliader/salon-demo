# Студио Лале — landing page with online booking

A demo site for a fictional hair and nail salon in Burgas, Bulgaria. One page: services and prices, photos, reviews, FAQ, map, and a booking form that sends the request to a backend of your choice.

![Hero section](docs/screenshot.png)

The salon, address and phone number are made up. The form is real.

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

The form in `src/components/BookingForm.astro` sends a `POST` with a JSON body to the URL in `PUBLIC_LEAD_ENDPOINT`:

```json
{ "name": "Мария", "phone": "+359 88 123 4567", "service": "Маникюр с гел лак", "date": "2026-12-12", "comment": "Цвят лак: Тюлпан" }
```

- Any 2xx response shows the success message; anything else shows an error with a link to call the salon.
- With no endpoint set (the default) the form only shows the success message and sends nothing. Fine for a demo, not for production.
- The `comment` field is prefilled when a visitor picks a polish colour in the hero.

Copy `.env.example` to `.env` and set the endpoint:

```sh
cp .env.example .env
```

`PUBLIC_` variables are compiled into the page, so never put a secret in this one. The endpoint must allow cross-origin `POST` requests (CORS) from the site's domain.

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

To set the form endpoint for the published site, add a repository variable named `PUBLIC_LEAD_ENDPOINT` under Settings → Secrets and variables → Actions → Variables.

On Cloudflare Pages or Netlify, deploy from the repository with build command `npm run build` and output directory `dist`, and leave `ASTRO_BASE` unset.

## Photo credits

Photos are from [Pexels](https://www.pexels.com) (free to use):
[4969835](https://www.pexels.com/photo/modern-hairdressing-salon-interior-with-comfy-chairs-and-big-mirrors-4969835/),
[3993453](https://www.pexels.com/photo/woman-having-a-haircut-3993453/),
[4677845](https://www.pexels.com/photo/a-person-getting-a-nail-polish-4677845/),
[7750098](https://www.pexels.com/photo/photo-of-the-interior-of-a-salon-7750098/).
