# Feature Specification: OneStep Corporate Website

**Proposed Feature Branch:** `001-corporate-website` (not created; reconcile with existing repository)
**Created:** 2026-12-05
**Status:** Approved for planning — 2026-12-05; launch dependencies remain
**Input:** Approved Phase 01 baseline and Master Prompt; OneStep Company Profile Updated, 25 pages.

## Clarifications — 2026-12-05
- Owner approved +966557792614 for telephone and WhatsApp, info@onestepcons.com for email.
- Structured inquiry without storage, with preview and visitor-controlled external handoff.
- Legal name supplied: OneStep. Domain label: OneStepcons; proposed FQDN onestepcons.com pending confirmation. Analytics deferred.

## User Scenarios & Testing

### US1 — Understand the offer (P1)
As a business owner, I want to understand the company's remote operational and advisory offer so I can assess its relevance.
**Why:** Clear positioning is the primary business need.
**Independent test:** Open either homepage and identify audience, offer, service models and assessment CTA.
1. Given a first visit, when the homepage loads, then the offer, intended audience and assessment CTA are visible without requiring interaction.
2. Given a visitor exploring the homepage, when they navigate the content, then all eight service areas, five methodology stages and team experience are available.
3. Given a visitor exploring the company, when they open About or methodology, then they see verified profile information and the distinction between team experience and company age.

### US2 — Select the right service (P1)
As a decision maker, I want to compare services and understand deliverables and responsibilities before making contact.
**Why:** Service specificity is essential to qualified inquiries.
**Independent test:** Navigate from services overview to each of eight service pages in both languages.
1. Given the service overview, when selecting any service, then its dedicated page shows challenges, scope, deliverables, engagement models and relevant responsibility boundaries.
2. Given ERP, when reviewing the service, then pre-implementation and implementation-stage business-side support are distinguished from technical implementation by the partner.
3. Given Finance, when reviewing bookkeeping, zakat and tax, then the licensed accounting partner caveat appears; no unverified partner identity or direct license claim is displayed.
4. Given a sector page, when selecting a relevant service, then a valid link reaches that service.

### US3 — Request an assessment (P1)
As a prospective client, I want to contact OneStep with a relevant inquiry without creating an account.
**Why:** Primary conversion journey.
**Independent test:** From a service page and contact page, exercise each verified channel and the invalid-input paths.
1. Given any service, when selecting the assessment CTA, then the assessment journey identifies the selected service and explains the 60-minute initial session without implying a confirmed appointment or free pricing.
2. Given a verified WhatsApp channel and valid inquiry fields, when the visitor reviews and chooses to continue, then an external WhatsApp compose destination contains the encoded inquiry; sending remains the visitor's action.
3. Given missing required information, when attempting to continue with a structured inquiry, then accessible field errors appear and no handoff occurs.
4. Given unavailable or unverified WhatsApp, when visiting the assessment journey, then WhatsApp is hidden and verified telephone/email alternatives are offered.
5. Given verified telephone or email, when selecting it, then the appropriate external handler opens with the correct recipient. No successful delivery or booking is claimed.

### US4 — Navigate in either language and on any device (P1)
As an Arabic or English visitor, I want equivalent content and accessible navigation on my device.
**Why:** Both languages and responsive access are approved release requirements.
**Independent test:** Switch locale on every page type and navigate at 320, 768 and 1440 CSS pixels with keyboard and touch.
1. Given an Arabic service page, when switching to English, then the equivalent service opens with LTR reading order and correct language metadata; switching back restores Arabic RTL.
2. Given keyboard-only use, when navigating menus, FAQ and inquiry fields, then every control is reachable, labeled and visibly focused, without focus traps.
3. Given reduced-motion preference, when navigating, then nonessential motion is disabled and content remains available.
4. Given a missing URL, when opening it, then a localized recovery page provides valid home and service links and returns a not-found status.

### US5 — Find accurate information through search (P2)
As a search visitor, I want a relevant landing page with accurate company and service information.
**Why:** Organic discovery and machine-readable content support lead generation.
**Independent test:** Inspect each public page and launch/staging behavior against the metadata checklist.
1. Given a public service URL, when inspecting it, then unique localized title, description, canonical, language alternatives, semantic headings and descriptive content are present.
2. Given staging, when accessed without authorization, then access is denied or gated; crawler exclusions are also present.
3. Given approved production launch, when inspecting discovery files, then sitemap contains only canonical indexable public pages and robots rules allow intended indexing.
4. Given structured data, when validating it, then it matches visible verified content and contains no fabricated ratings or credentials.

### US6 — Maintain trustworthy content (P2)
As an authorized content maintainer, I want to update approved business content without duplicating inconsistent facts.
**Why:** Content integrity and maintainability across two languages.
**Independent test:** In a nonproduction test copy, change a contact record and verify all relevant published views reflect the approved change.
1. Given an approved contact update, when the site is rebuilt/published through the authorized workflow, then all relevant pages use the same updated data.
2. Given a missing client name, credential or case study, when content is prepared, then unsupported sections are excluded rather than populated with placeholders.
3. Given an illustrative image, when reviewing its asset record, then source, rights, purpose and localized alt text or decorative status are documented; it is not represented as actual company work.

## Edge Cases
- No verified contact channel: assessment/public launch blocked; no dummy destinations.
- WhatsApp unavailable on device: visible phone/email fallback; no claim that message was sent.
- Invalid or oversized inquiry, special characters, Arabic text: accessible validation, safe encoding, no unsafe URL construction.
- Missing translation: affected page cannot be released as complete; no silent mixed-language fallback.
- Slow network or image failure: readable text, CTA and navigation remain usable.
- JavaScript or animation unavailable: essential content and contact links remain accessible.
- Unknown route or locale: localized 404 with recovery links; avoid redirect loops.
- Unverified claim or image rights: omit asset/claim until approved.

## Requirements

### Functional Requirements
- FR-001: Provide equivalent Arabic (default RTL) and English (LTR) content for all approved public page types. [US1,US4]
- FR-002: Provide homepage, About, services overview, eight service detail pages, sectors, methodology, contact, assessment, privacy and localized 404. FAQ is embedded where useful. [US1,US2,US3,US4]
- FR-003: Homepage must explain the business challenge, offer, eight service areas, two engagement models, sectors, methodology, team experience, relevant FAQ and assessment CTA. [US1]
- FR-004: Service pages must reflect profile-specific challenges, scope, deliverables, engagement models and responsibility limits; include relevant services and assessment CTA. [US2]
- FR-005: Distinguish continuous monthly operational support from one-time or recurring advisory; ERP uses its own pre/during implementation model. [US2]
- FR-006: Publish accounting partner caveat and client approval/payment, physical warehouse/fleet work and technical ERP implementation boundaries where applicable. [US2]
- FR-007: Present target sectors from profile p5 and provide relevant links without implying unverified clients. [US2]
- FR-008: Present five methodology stages in profile order: As-Is, To-Be, remote execution, quality/reporting, continuous improvement. [US1]
- FR-009: Attribute experience figures to team expertise, never company age; do not assign numeric ERP experience. [US1,US6]
- FR-010: Provide consistent assessment CTA on homepage, service pages and contact/navigation entry points; describe 60-minute session without booking or price promises. [US3]
- FR-011: Offer only independently owner-confirmed contact channels; phone and email listed in profile are +966557792614 and info@onestepcons.com, location Riyadh, Saudi Arabia. [US3,US6]
- FR-012: WhatsApp handoff must be conditional on owner confirmation, preserve service context, preview the message, and require visitor action to send. [US3]
- FR-013: Structured inquiry must validate required fields, provide readable error messages and encode special characters safely. Approved structured inquiry fields: contact name and company required; service or Not Sure required; brief need optional; no extra sensitive data. [US3]
- FR-014: Do not persist inquiry data or transmit it to OneStep before visitor-initiated external handoff; disclose external channel transfer; do not claim delivery. [US3]
- FR-015: Provide clear navigation and locale switch to equivalent page; no dead links or unimplemented destination labels. [US4]
- FR-016: Provide responsive readable layouts and keyboard-operable controls with visible focus and appropriate language/direction. [US4]
- FR-017: Respect reduced motion; ensure optional animation never blocks access to core content. [US4]
- FR-018: Provide localized 404 recovery with home/services links and correct status. [US4]
- FR-019: Provide localized unique search metadata, canonical and language alternatives, semantic hierarchy and internal links. [US5]
- FR-020: Provide sitemap, robots controls, social sharing metadata and truthful applicable structured data. [US5]
- FR-021: Protect staging access and prevent staging indexing; public launch requires explicit approval. [US5]
- FR-022: Provide an approved privacy notice reflecting actual collection, external channels and analytics behavior; no analytics or nonessential tracking in v1 unless separately approved. [US3,US5]
- FR-023: Maintain a consistent approved content source for repeated business facts and paired translations. [US6]
- FR-024: Document image provenance, rights, purpose and accessibility; label illustrative imagery appropriately and never misrepresent it. [US6]
- FR-025: Exclude unverified clients, projects, credentials, testimonials, offices, staff identities and guaranteed outcomes. [US6]
- FR-026: Provide authorized content maintenance workflow and documentation; no public CMS or customer account required. [US6]
- FR-027: Present FAQ answers only where supported by approved facts; preserve access without reliance on motion. [US1,US4]

### Quality and Release Requirements
- QR-001: Approved Cinematic Corporate Premium reference (references/approved-home-ar.png); photography central, navy/cyan identity, restrained champagne-gold CTA and icons, image-led eight-service directory, diagonal architectural geometry. No motion-first experience. Reference is directional, not literal acceptance of inaccurate mockup copy; unapproved screens require review before their implementation.
- QR-002: Meet WCAG 2.2 AA target using automated and manual checks, including keyboard, contrast, zoom and RTL.
- QR-003: Target LCP <=2.5s, CLS <=0.1 and INP <=200ms when representative field data exist; Lighthouse performance >=90 on representative production pages under documented conditions.
- QR-004: Protect secrets, validate inputs, safely encode outputs, use appropriate secure headers and external links, check dependencies and apply risk-appropriate spam/rate limiting where applicable.
- QR-005: Release requires actual automated/manual QA, desktop/mobile screenshots, working production build, documentation, rollback instructions, no unresolved critical/high severity issues and explicit approval before public deployment.

### Key Entities
- Company: approved identity, market, city, contacts and claims.
- Service: localized name, challenge, scope, deliverables, model, limitations and related services.
- Sector: localized audience needs and relevant services.
- Methodology stage: order, localized name and description.
- Inquiry: transient visitor-entered fields, selected service and external channel; no server record required.
- Localized page: paired language identity, content, navigation and discovery metadata.
- Image asset: provenance, rights, purpose, accessibility and illustrative status.

## Success Criteria
- SC-001: All eight service detail pages and all approved page types exist in both languages, with no missing required content; pass US1/US2 content audit.
- SC-002: 100% of verified contact destinations and required valid/invalid/fallback inquiry scenarios pass; no unverified CTA or false booking confirmation.
- SC-003: At least 4 of 5 representative business-user testers identify the offer and reach a relevant service or contact path within 90 seconds without assistance (proposed usability target; not measured).
- SC-004: 100% of locale pairs, navigation links and localized error routes pass checks; no horizontal overflow at tested widths for standard page content.
- SC-005: All tested public canonical pages pass metadata and language-alternate checks; no staging URL included in public sitemap; structured data matches approved facts.
- SC-006: All required asset records and business claim review checks pass; no unsupported company claim published.
- SC-007: QR-002/003 targets met on documented representative pages; unavailable field INP explicitly marked unmeasured rather than passed.
- SC-008: All release gates in QR-004/005 met with recorded evidence before public launch.

## Assumptions and Dependencies
- Source: supplied updated company profile pp1–6, 7–22, 23–25; Master Prompt sections 2, 5–15; Phase 01 approval 2026-12-05.
- Approved architectural constraints (separate from functional behavior): Astro, TypeScript, Tailwind; see plan.md.
- No login, customer database, online payment, CRM integration, booking calendar, public CMS, chatbot, unverified portfolio, testimonials or blog in v1.
- Proposed locale route scheme and final page slugs deferred to technical planning.
- Owner confirmed telephone, WhatsApp and email on 2026-12-05; operational reachability tests remain a release dependency.
- Owner supplied legal name OneStep and domain label OneStepcons; proposed FQDN onestepcons.com is unverified. Legal publication details, domain control, privacy text and image rights remain launch dependencies. No need to invent facts to progress design.
- Existing project branch and work must be inspected before applying this draft; branch name is illustrative only.
- Owner decisions recorded in clarification-register.md. Domain suffix and reachability remain launch dependencies; design approval still required.
