# GTA Foundation site

The organisation homepage for GTA Foundation (Get Tech API), served at <https://gettechapi.github.io>. It is a single static page built with Astro.

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Layout

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | The home page |
| `src/layouts/Base.astro` | The document head: fonts, favicon, meta tags |
| `src/data/site.ts` | Release figures, collections and repositories. Update it with each release. |
| `src/styles/global.css` | Colour tokens and layout |
| `public/` | Logo and favicon |
| `BRAND.md` | Colours, type and logo rules |

## Deploy

Every push to `main` builds the site and publishes it to <https://gettechapi.github.io> with GitHub Pages (`.github/workflows/pages.yml`). Nothing runs on a schedule.

## Licence

Code is MIT (see `LICENSE`).
