# Implementation Plan — OneStep Corporate Website
Date: 2026-12-05 | Spec: [spec.md](spec.md) | Branch: existing branch to reconcile; no branch created.
Status: architecture and Arabic homepage direction approved; task and document analysis prepared; implementation blocked pending repository audit and explicit authorization.
## Summary
Static bilingual B2B corporate site, Editorial Corporate photography-first, eight service areas, structured assessment without storage. Preserve existing verified work after audit; replace motion-first presentation only after visual approval.
## Technical context
Astro static output; strict TypeScript; Tailwind and CSS custom properties; Node supported LTS compatible with existing lockfile; exact versions chosen after repository audit. Minimal client JS, no React unless demonstrated need. Local typed content collections, paired locales, no DB, no API, no authentication. GitHub Actions, Playwright, axe, Vitest where useful. Proposed Cloudflare Pages static hosting with Access-protected previews; verify account capabilities. 16 indexable page types per language (32 pages before exclusions) plus localized 404 handling. No analytics.
## Constitution check (pre/post design, document review)
| Principle | Design response | Status |
|---|---|---|
| I Evidence | claim IDs, service limits, source manifest | aligned on paper |
| II Design | bilingual comps required; photography rights | Arabic homepage direction approved; remaining screen/state review pending |
| III Simplicity | static; no backend | aligned |
| IV Search/privacy | canonical config gate, no tracking, restricted previews | hosting verification pending |
| V Performance/accessibility | budgets and test guide | unmeasured |
| VI QA | quickstart and traceability | execution pending |
| VII Delivery | audit existing branch; no writes now | aligned |
No justified architectural exception. Do not implement until pending design and workflow gates close.
## Structure decision
Single existing repository; proposed logical ownership: src/pages (routes), src/layouts, src/components/{ui,layout}, src/features/{home,services,assessment}, src/content (locale pairs), src/config (public business facts and release flags), src/styles (tokens), public/brand, tests/{e2e,unit}, docs, .github/workflows. Reconcile actual structure, do not blindly move files.
## Sequence
1. Read-only audit of existing branch, git status, dependencies, routes, content and prior screenshots; preserve uncommitted work.
2. Preserve approved Arabic home reference; review corrected EN, finance, ERP, assessment and navigation states; approve production asset manifest before use.
3. After approval only: checklist, tasks and cross-artifact analysis; then foundations, pages, conversion, SEO, QA in independent milestones.
4. Release gate: verified legal/domain/contacts/rights, approved privacy, protected previews, actual tests and explicit public launch approval.
## Artifacts
research.md, data-model.md, contracts/, quickstart.md, docs/ design/security/search/performance plans. tasks.md and analysis.md added in Phase 04. Spec Kit CLI and hooks not executed: live repo unavailable in this planning workspace.
