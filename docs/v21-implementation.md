# OneStep V2.1 — targeted visual and service-route upgrade

## Scope
- Preserve the existing V2 Astro project and its dependency lockfile. Add one shared layout, a bilingual service catalog, directory/detail templates and static route generators.
- Existing Arabic and English homepage content is retained. Home entry points now use the shared layout and service cards link to the relevant page.
- Existing `site.css`, `site.js`, other photos, old HTML previews and configuration are preserved. The real Astro pages load `premium-v21.css` and `site-v21.js`; the old standalone previews remain historical and are not the V2.1 acceptance target.
- Two locally installed Fontsource packages supply IBM Plex Sans Arabic and Manrope Variable. No external font requests or bundled private font files are included in the patch. Install the packages using the instructions before building.
- Hero desktop and mobile WebP versions derive from the previously generated illustrative OneStep hero photo. Original illustrations, not company staff, premises or project evidence. Desktop: 1728 x 885, 200834 bytes; mobile: 1120 x 573, 90122 bytes. Service images reuse V2 illustrations. No added tracking, data storage or third-party scripts.
- Motion: one-shot intersection-triggered reveals, a brief hero entrance, bounded desktop hero drift on scrolling, scroll progress, hover/focus states, and optional same-origin CSS view transitions on supporting browsers. Reduced motion disables movement. No scroll hijacking or video downloads.
- All eight service detail pages per language use the same template with localized data drawn from the company profile pp. 7–22. ERP uses the two implementation phases rather than the other services' two engagement models. Inquiry CTAs deep-link to the home assessment form with service slug selection. Actual WhatsApp message sending remains the visitor's action.
- Industry tiles remain informative rather than linking to unimplemented destinations. Other internal corporate pages are out of this patch scope.
- Keep staging `noindex,nofollow` and the existing robots file. No public release or analytics activation.

## Verification evidence
- Node syntax check of `site-v21.js` passed.
- Chromium smoke checks with the actual home main markup, new CSS/JS and a static equivalent of the navigation shell passed on 1440, 1280, 1181, 1024, 851, 390 and 320 px in both languages. Checks covered page overflow, 8 service card hrefs, menu opening and Escape, form preview/WhatsApp URL, invalidation on input change, scroll progress and reduced-motion opt-out. The harness used embedded assets and fallback fonts, not compiled Astro routes. Visual inspection covered top viewport of both languages. The last English headline-size refinement was not separately browser-tested.
- Route generator and bilingual catalog were reviewed structurally; service detail rendering and deep-link navigation through real Astro routes have not been executed here.
- npm registry DNS resolution failed in this environment (EAI_AGAIN); Astro 7.4.14 and Fontsource packages cannot be installed here. No claim of successful Astro build, final font rendering, zero vulnerabilities or complete visual QA. Run build and audit on the user's Windows environment.
- PowerShell is unavailable in this environment; the patch script was reviewed and its manifests/hash preconditions were validated against the V2 ZIP, but the installer has not been executed on Windows.

## Acceptance on Windows
1. Apply the patch in the actual project root (package.json present), then install the two font packages, audit, build, and run dev.
2. Inspect `/` and `/en/` at 1440, 390 and 320 px. Open the Services mega menu with mouse/keyboard; verify Escape and mobile menu behavior.
3. Open `/services/`, `/services/finance/`, `/services/erp/`, `/en/services/`, `/en/services/finance/`, `/en/services/erp/`; check all other service routes and the language switch on each detail page.
4. Click assessment CTA in a detail page; confirm the selected service and preview a test inquiry. Do not send real customer data.
5. Verify fonts load without network requests to external font providers. Inspect motion on scroll and enable OS reduced-motion preference. Check no horizontal overflow or clipped text.
6. No commit, push or deployment until the owner reviews the result.
