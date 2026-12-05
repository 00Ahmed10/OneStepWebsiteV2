# V2 visual implementation

The uploaded ZIP contained Astro ^5.0.0 and no lockfile, not the locally updated working copy. Astro is pinned to 7.4.14 based on the owner's successful npm audit. No generated lockfile is included; keep the owner's existing updated lockfile where possible and run npm install, npm audit and npm run build on Node 24.21.0. This environment uses Node 22.16.0, below the owner-reported minimum 22.23.4 for Astro 7.4.14. The Astro build and dependency security audit were not run here.

## Changes
- Both homepage locales: illuminated diagonal hero edge, horizontal logo derived from supplied brand mark, photographic service tiles, champagne gradient buttons, pearl texture, gold vector line icons, photographic engagement models, sector tiles, connected timeline, team experience display, responsive inquiry panel.
- Retained original text and contact workflow, staging noindex, specs and original logo asset. Service tiles select the relevant inquiry service; dedicated service routes are not implemented yet.
- Added sector list and homepage navigation. Claims of team experience are not company age. Counts 8, 5 and 60 are grounded in the supplied profile.
- Inquiry preview remains client-side. No automatic send, no storage. Changing input invalidates preview. Script-disabled submit button prevents ordinary submission without JavaScript; server-side form handling is absent.

## Actual browser checks
Chromium via Playwright, loading the static preview HTML and embedding the same CSS, JavaScript and local images as data URLs because browser navigation was blocked by the environment. Arabic and English at 1440, 390 and 320 px all passed: 8 service tiles, no horizontal overflow, logo loaded, mobile menu open/close, service preselection, inquiry preview, WhatsApp URL generation, preview invalidation on edit, no uncaught JS errors. Screenshots are from actual HTML rendering, not AI mockups. This is not an Astro production build or live navigation test. Browser compatibility beyond Chromium, accessibility audit, measured performance, complete internal pages and final font files remain pending.

Typography currently uses IBM Plex Sans Arabic / Manrope only when available locally, with fallbacks; final font delivery is pending. Asset imagery is illustrative, not documentary proof of OneStep employees, offices or projects. Sector tiles reuse thematic service imagery in this milestone. No GitHub or deployment actions performed.
