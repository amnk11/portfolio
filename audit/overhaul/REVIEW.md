# Aman Kumar · Portfolio overhaul

**Local production candidate.** Baseline a489f4d. All work remains local. [Production as inspected](before/production.jpg) served the earlier layout on www.amnk.tech. The old public address in the prior commercial audit no longer identifies the production site. The live homepage declared the old canonical in the [baseline browser record](before/log.txt). No production, DNS, GitHub or project changes were made.

## Visual comparison

| View | Before | After |
|---|---|---|
| Desktop · 1440 | [Hero](before/home1440-hero.jpg) · [Home](before/home1440.jpg) | [Hero](after/home1440-hero.jpg) · [Home](after/home1440.jpg) |
| Tablet · 768 | [Hero](before/home768-hero.jpg) · [Home](before/home768.jpg) | [Hero](after/home768-hero.jpg) · [Home](after/home768.jpg) |
| Phone · 390 | [Hero](before/home390-hero.jpg) · [Home](before/home390.jpg) | [Hero](after/home390-hero.jpg) · [Home](after/home390.jpg) |
| Riven | [Desktop](before/riven1440.jpg) · [Mobile](before/riven390.jpg) | [Desktop](after/riven1440.jpg) · [Mobile](after/riven390.jpg) |
| Sahay | [Desktop](before/sahay1440.jpg) · [Mobile](before/sahay390.jpg) | [Desktop](after/sahay1440.jpg) · [Mobile](after/sahay390.jpg) |
| Résumé | [Desktop](before/resume1440.jpg) · [Mobile](before/resume390.jpg) | [Desktop](after/resume1440.jpg) · [Mobile](after/resume390.jpg) |

![Final desktop composition](after/home1440-hero.jpg)

## Problems and decisions

- **Identity.** The original full-height mountain displaced the introduction and visually hid Kumar in the heading. The replacement pairs a solid sans first name with an offset italic surname. The original illustration recedes to the right on a dark ground. The mark now anchors the domain in navigation. Role, location, stack, direct Work and résumé actions, profiles and contact all appear in the opening view at the tested phone and desktop heights.
- **Reading cost.** At 390px the homepage shrank from 7,996 to 4,941 CSS pixels, about 38%. At 1440px it dropped from 6,278 to 4,433, about 29%. These are browser layout measurements, not measures of conversion. Removed the standalone retry callout, retry CTA, services section, database anecdote, long engagement process and repeated contact conditions. Kept capabilities in About and the evidence in the projects.
- **Project hierarchy.** [Work](after/work.jpg) uses alternating compositions, a wider editor mount for Riven and a separate referral review for Sahay. Phone previews use the original phone captures with a faded crop on the homepage. The complete capture is available in the [gallery](after/gallery.jpg) and on each case page. Preview captions distinguish local demo data. The live product and team prototype are explicit. Riven’s recorded test proves matching response IDs and one delivery record in a specific concurrent scenario. No guarantee of a single remote Sheets write. [CI evidence](ci.txt) confirms the pinned job. Sahay’s device, server and receiving role have separate states. The 12-row disclosure, conflict flagging, simulated SMS and unverified offline restart remain clear.
- **Navigation.** All links remain visible even on narrow screens. A two-row header avoids a menu dependency. It scrolls away to leave room for actual software. Case pages provide return, sibling and Contact links. Static anchors, native details, dialog and visible keyboard focus avoid a scroll controller or additional motion library.
- **Performance.** The hero uses responsive Next image delivery, eager loading and a high priority hint. The case lead images receive priority while subsequent captures load lazily. The gallery loads full-resolution assets on demand with embedded blur, explicit progress and error text. The font configuration requests variable Plus Jakarta Sans and only the italic Instrument Serif face. The main content is server rendered. Client work stays in the gallery and clipboard control. No added package or third-party script.
- **SEO.** Centralized the production origin at https://www.amnk.tech for metadata, canonical and Open Graph URLs, Twitter images, sitemap and robots. Each page has distinct title and description. Homepage JSON-LD identifies a ProfilePage and Person with professional profiles. Replaced the social card with a [1200 × 630 rendering](../../public/share.jpg) of the new identity. The root URL may serialize without its trailing slash in Next metadata. Tests compare normalized URLs.
- **Résumé.** Project names link to case studies. Product, source, portfolio and professional links remain accessible. Printed HTML and the updated download each fit one A4 page in Chromium. PDFKit identified ten links with production destinations and no localhost URLs. The previously approved number appears only in the download. No CGPA. Printed and downloaded content was visually checked. The PDF is a static export and must be refreshed when content changes.

## Iteration record

1. [First composition](pass1/home1440-hero.jpg) and [phone](pass1/home390-hero.jpg). The name competed with the cabin on small screens, and tight tracking joined words optically. Moved the crop, deepened the left fade, loosened heading tracking and reduced desktop vertical space.
2. [Second phone pass](pass2/home390-hero.jpg) and [tablet](pass2/home768-hero.jpg). Reviewed real project controls, image delivery and gallery behavior. Removed redundant arrows on narrow project rows after GitHub wrapped to a third line of content on the smallest Sahay layout. Switched the hero from preload to explicit eager/high after an LCP hint. Rechecked all nine widths. The first development screenshot harness forced eager attributes before hydration and caused warnings. Replaced that mutation with scrolling, then checked untouched pages and the production build. The warnings did not recur.

## Verification

- [Build](build.log) and [test log](tests.log) — bun run build, bun run lint, node_modules/.bin/tsc --noEmit and node --test tests/*.mjs succeeded. Nine regression tests include the new homepage exclusions, canonical URLs and structured data. Next builds static routes for all four pages.
- [Chrome production matrix](after/log.txt) — all 36 page/width combinations returned 200, no document overflow. Screenshots captured at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Full-page files follow after/{home,riven,sahay,resume}{width}.jpg. Viewports used browser emulation.
- [Interaction checks](qa.txt) — 26 axe scans with WCAG 2, 2.1 and 2.2 A/AA tags across 320, 390, 768 and 1440, including open disclosures and mobile dialogs. No automated violations or observed browser errors. Exercised skip link, section links, top, keyboard and touch activation, gallery navigation, fit, magnification, Escape, focus restoration, state rows, toggle details, clipboard readback, fallback and a byte-for-byte PDF download. The [delayed gallery check](slow.txt) introduced one second of network delay for original images, verified loading feedback for both modes, keyboard panning, tab isolation, close-button focus and Work return. No assistive technology or physical-device certification.
- [Links](links.txt) — 15 local destinations checked against anchors and route responses, one mailto inspected and 25 HTTPS destinations checked. Across [GET](external.txt), [HEAD retries](retry.txt) and [browser verification](live.txt), 24 HTTPS destinations responded 200. LinkedIn returned 999 even in automation with Chrome, so profile access is inconclusive. Initial timeouts are retained as 000 in the logs. No emails sent. The actual portfolio on the new domain was reachable. Public project login and third-party delivery were not exercised.
- [Homepage Lighthouse](lighthouse.txt) and [other routes](routes-lighthouse.txt) — local production server, Lighthouse 13.9.1, headless Chrome 159. Single navigation samples, simulated mobile at 150ms RTT, 1,638.4 Kbps and 4× CPU slowdown. Desktop preset at 40ms RTT, 10,240 Kbps and 1× CPU. Local server and image caches can influence results.

| Page and mode | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Home mobile | 100 | 100 | 100 | 100 | 1.84 s | 0 |
| Home desktop | 100 | 100 | 100 | 100 | 0.38 s | 0 |
| Riven mobile | 100 | 100 | 100 | 100 | 1.35 s | 0 |
| Sahay mobile | 100 | 100 | 100 | 100 | 1.75 s | 0 |
| Résumé mobile | 100 | 100 | 100 | 100 | 0.75 s | 0 |

Lighthouse still identified potential unused JS and legacy JS savings and a mobile render-blocking opportunity. No field INP, production Core Web Vitals, conversion data or performance uplift can be inferred. The largest remaining UX compromise is the length of full phone screenshots on detail pages. The gallery allows a desktop overview and zoom for closer inspection.

## Changed files

- app/layout.tsx, app/page.tsx and app/globals.css — identity, layout, spacing, responsive system, accessibility, interactions and print.
- app/projects/[slug]/page.tsx and app/resume/page.tsx — route-specific hierarchy and navigation.
- components/Hero.tsx, Work.tsx, Studies.tsx, Product.tsx and Gallery.tsx — opening view, product display, system flows, progressive disclosure and loading states. Removed components/Services.tsx.
- config/meta.ts and config/portfolio.ts — shared URLs, structured data, status, copy and experience. Existing app/sitemap.ts and app/robots.ts inherit the corrected origin.
- public/share.jpg and public/aman-kumar.pdf — refreshed outputs. Removed the unused stock file, globe, next, vercel and window SVGs. Left unrelated assets and package versions untouched.
- tests/portfolio.test.mjs and audit/overhaul/ — regression coverage and review evidence. Earlier reviews are unchanged.

## Final review and release

A recruiter can see the full name, specialization and résumé before scrolling. An engineer can verify the exact test without reading it on the homepage. A founder can distinguish implemented features from prototype behavior. The editorial identity is strongest in the opening view. Below it, real product screens and a light About section carry the visual contrast. On a slow connection, usable text precedes full-resolution gallery assets. No new client outcomes, clinical validation or operating guarantees are implied.

1. After separate authorization, release the reviewed build to the existing production project. Keep www.amnk.tech as primary. The existing apex redirect returned HTTP 308 to the matching www path. Keep the Vercel domain amnk.tech configured as a permanent 308 redirect to www.amnk.tech with path and query preserved. No DNS or hosting changes were necessary.
2. In a fresh session on the released domain verify all four direct URLs, hard reloads, canonical and social tags, profile JSON-LD, robots, sitemap, card image and actual PDF. Check that the old social card and download are no longer cached. Test a shared link preview and run a structured-data validator.
3. Recheck keyboard and real-phone navigation, especially gallery zoom and focus. Manually verify LinkedIn and mail handling. Repeat Lighthouse against the deployed origin and monitor field data when available.
