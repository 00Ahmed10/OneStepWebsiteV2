# Research decisions
- Static Astro: approved stack, content-first and minimal runtime. Alternative SSR rejected absent server features. https://docs.astro.build/en/guides/internationalization/
- Routes: Arabic root, English /en/; stable shared ASCII slugs; explicit locale pair registry. Alternative both prefixed rejected for simpler default entry. Unknown locale handled by actual host 404.
- Content: typed locale-paired files, stable IDs, single public contact config. Alternative CMS deferred; no database.
- UI: semantic HTML/CSS, small progressive JS for menu and inquiry; avoid runtime 3D. Alternative existing motion retained only if approved and nonessential.
- Hosting: Cloudflare Pages proposed for static output; verify protected previews, headers and true 404 before adoption. Existing host may be retained if equivalent.
- Dependencies: audit actual Node/lockfile before pinning versions; no speculative upgrade.
- Analytics: none, including third-party pixels; Search Console verification only after domain authorization.
- Spec Kit workflow reference: https://github.com/github/spec-kit/blob/main/templates/commands/plan.md ; documentation prepared manually; no CLI/hook execution claimed.
