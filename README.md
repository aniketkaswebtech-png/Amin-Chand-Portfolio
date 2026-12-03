# Amin Chand — React portfolio

Live website: https://amin-chand-portfolio.vercel.app

Source: https://github.com/aniketkaswebtech-png/Amin-Chand-Portfolio

A six-page Shopify developer portfolio with an original violet, midnight-blue and coral design, locally hosted fonts, moving skill and project marquees, and a collection of 46 projects from the user’s portfolios.

## Run

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The build creates static entrypoints for `/`, `/about`, `/services`, `/portfolio`, `/reviews`, and `/contact`. Upload `dist` to a static host. No environment variables or backend are required.

## Features

- Six distinct pages with client-side navigation and direct URL entrypoints.
- Persistent light/dark theme and mobile navigation.
- Continuous skills marquee and a project image marquee with pause/resume controls.
- 46 projects with category filters, search, empty states and accessible detail dialogs.
- Upwork client feedback excerpts and profile highlights.
- Contact brief builder. Details remain in the browser; visitors explicitly copy and share their brief on Upwork.
- Staggered banner entry, one-time scroll reveals, project/process transitions, hover feedback and a subtle reading progress indicator.
- Reduced-motion support, keyboard navigation and responsive layouts.

## Edit

- `src/data.js`: profile links, project entries, services, client feedback and FAQs.
- `src/pages.jsx`: content and page layouts.
- `src/components.jsx`: shared navigation, marquees, cards and dialogs.
- `src/router.jsx`: navigation and route handling.
- `src/styles.css`: theme, typography and responsive design.
- `public/images`: locally stored photographs and project screenshots.
- `public/fonts`: locally hosted Google Fonts and their SIL Open Font Licenses.

## Verification

With the dev server running, use:

```sh
npm run test:ui
```

The test uses an installed Google Chrome browser. Override `PORTFOLIO_CHROME_PATH` for another compatible Chromium installation, or `PORTFOLIO_BASE_URL` to test a different server.

Browser checks cover all six pages at 1440, 768, 390 and 320 pixels, image loading, horizontal overflow, project filters/search/dialogs, marquee controls, contact briefs, FAQ keyboard interaction, persistent themes, mobile menus and browser history. QA screenshots are written to the ignored `outputs/qa` directory.

## Content and imagery

Profile: https://www.upwork.com/freelancers/shopifyexpertonupwork

Feedback/consultation: https://www.upwork.com/services/consultation/development-it-amin-1525054514682306560

Project screenshots, supplied by the user: https://kuldeepak-portfolio.vercel.app/ and https://deeksha-portfolio-seven.vercel.app/

Structure/design reference: https://deeksha-portfolio-seven.vercel.app/

The profile snapshot lists 792 total jobs, 16K hours, 4.8/5 and 590 reviews. These values can change. Client feedback is presented as short excerpts. The user confirmed that the projects in both supplied portfolios are their work. The collection combines 31 entries from Deeksha and 17 from Kuldeepak, merging the two shared Wired Messenger and Minisport entries into 46 unique projects. Original project URLs are retained where supplied. No additional project clients or outcomes were invented.

The hero features the actual Numéroter and Südara project screenshots from the supplied portfolio.

Editorial photographs from Unsplash:

- Interior: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- Product still life: https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd
- Workspace: https://images.unsplash.com/photo-1497366754035-f200968a6e72
- Fashion: https://images.unsplash.com/photo-1515886657613-9f3515b0c78f

Original image URLs are `https://images.unsplash.com/photo-<photo identifier>` using the identifiers above. Fonts are Outfit, Plus Jakarta Sans and DM Serif Display from Google Fonts; license files are included beside the font files.

## Vercel deployment

Production: https://amin-chand-portfolio.vercel.app

Vercel project: `aniketkaswebtech-2882/amin-chand-portfolio`.

The tracked `vercel.json` sets the Vite framework, `npm run build`, `dist` output and SPA deep-link fallback. No environment variables are required.

The project is deployed through the Vercel CLI. With the existing local project link and authenticated account, deploy updates with `npx vercel --prod`.

GitHub source is pushed to `aniketkaswebtech-png/Amin-Chand-Portfolio`. Automatic deployments require linking the repository in Vercel. The current Vercel account must first have a GitHub Login Connection for this GitHub account; this link has not yet been enabled.
