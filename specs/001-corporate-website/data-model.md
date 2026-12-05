# Content model (no database)
| Entity | Fields / rules |
|---|---|
| Company | brandName, legalNameOwnerSupplied, city, country, phoneE164, whatsappE164, email, proposedOrigin, originVerified, channelApproval, sourceRef; one shared record |
| Service | stable ID, slug, locale, title, summary, challenges[], operational[], advisory[], boundaries[], relatedIds[], imageId, sourceRefs[], metadata; ERP uses before/during arrays instead |
| Sector | ID, locale, title, need, relatedServiceIds, sourceRef; eight profile audiences |
| Methodology | order 1..5, locale, title, description, sourceRef |
| Claim | ID, exact proposition, source/page, approval, publication restriction; team expertise not company age |
| Page | ID, locale ar/en, path, alternateId, title, description, indexable flag |
| Asset | ID, path, rights, source, illustrative flag, alt per locale or decorative, crop, approval |
| Inquiry | name, company, serviceId or unsure, optional need, locale; memory only, discarded on navigation/reload; no persistence |
Validation: unique IDs and slugs per locale, exact locale pairs, resolvable references, approved source and rights for published claims/assets; safe channel constants; no missing translation fallback. Inquiry states: editing -> invalid or preview -> external handoff; never sent/booked state. No migrations or database.
