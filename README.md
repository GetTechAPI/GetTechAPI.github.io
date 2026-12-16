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
| `src/layouts/Base.astro` | The document head: fonts, favicon, meta tags, canonical link, Open Graph tags and the schema.org `Organization` block |
| `src/data/site.ts` | Repositories, and the loader for the figures (see below) |
| `src/styles/global.css` | Colour tokens and layout |
| `public/` | Logo, favicon, the Open Graph image (`og.png`), `robots.txt` and `llms.txt` |
| `BRAND.md` | Colours, type and logo rules |

## Figures

The record count, verified count, collections and release are not written by hand. The build reads them from TechAPI's [`v1/index.json`](https://gettechapi.github.io/TechAPI/v1/index.json) and [`v1/verification.json`](https://gettechapi.github.io/TechAPI/v1/verification.json), and a small script refreshes them in the browser so the page stays current between deploys. If the API cannot be reached at build time, the build uses `fallback` in `src/data/site.ts`; update that only when it is far behind.

## Site-root files

This site is served at the root of `gettechapi.github.io`, the host that also serves the TechAPI, game-catalog and cpu-engineering-samples sites. Crawlers read `robots.txt` only at the root, so `public/robots.txt` here covers all of them and lists their sitemaps. `public/llms.txt` points to each data site's own `llms.txt`.

## Deploy

Every push to `main` builds the site and publishes it to <https://gettechapi.github.io> with GitHub Pages (`.github/workflows/pages.yml`). Nothing runs on a schedule.

## Licence

Code is MIT (see `LICENSE`).
