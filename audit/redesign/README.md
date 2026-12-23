# Editorial portfolio redesign — verification record

## Direction and audit
The previous homepage used a fantasy hero, an italic display treatment, alternating project rows, a narrow skills table, and a generic mail footer. The new palette is warm paper, ink, muted stone, cobalt, a cool product mount and an olive-tinted Sahay mount. The primary type system is the native Helvetica/Arial sans-serif stack (no remote font request).

All current routes, components, metadata, eight product captures, the existing PDF, and historical audit records were inspected. Product captures are labelled local demo data; the case studies retain pinned repository evidence and qualifications. The public domain could not be resolved by the workspace shell. Historical audits remain historical rather than new verification.

- Home: real Riven editor anchor, featured dashboard, distinct referral composition, capabilities tied to code, concrete services, verified experience and mailto inquiry.
- Case studies: role and problem, screen walkthrough, process diagrams, exact concurrency scenario, source links, limitations and progressive disclosures.
- Résumé: same content and downloadable PDF; updated web layout.
- Showcase: self-contained /showcase with only on-page anchor links, no direct contact mechanisms, no external links or résumé. Mobile captures were selected because desktop captures contain demo email addresses. It is noindex/nofollow and not in the public sitemap. Portfolio-entry text is in docs/upwork-portfolio.md.
- Removed unused landscape and IPL art. Static Open Graph route regenerates the new social card; the old /share.jpg URL retains a visually matching JPEG for compatibility.
- No deployment, external service updates, or backend changes.

## Verified in this environment
- Next.js production build, all five public pages prerendered.
- TypeScript and ESLint.
- Seven static HTML/PDF regression tests, including metadata, navigation anchors, evidence limitations, and contact-free showcase link isolation.
- Generated social card visually inspected (1200 × 630).
- The development server could not listen: EPERM on 127.0.0.1:3100. Shell-launched Chrome exited SIGABRT and the computer-use Chrome connection timed out. Therefore live browser screenshots, browser interaction testing, accessibility scans, Lighthouse, and external destination status are **not verified**. No performance scores or responsive sign-off are claimed.

## Repeatable local browser QA
Start the site with `bun run dev` or `bun run build && bun run start`. Install Playwright in your test environment (not a production dependency), or set `PLAYWRIGHT_MODULE` to an existing Playwright module path. Run:

    bun run test:browser

Set `BASE_URL` if the dev server is not on port 3000. The script checks all five routes at the seven requested viewport widths and captures screenshots to `audit/redesign/screenshots`. It also tests the native screenshot dialog, Escape and focus restoration, evidence disclosures, the PDF download, homepage contact link, and showcase link isolation. It uses axe-core if available. This script is provided for repeatable QA, not a claim that a browser run succeeded.

Review the desktop and mobile screenshots, check the external project/source links in your own browser, and run Lighthouse against the local production server before deployment. Test that your mail client opens the direct inquiry draft; no message should be sent in QA.

## Static size and contrast checks

Gzip estimates of linked production assets (not actual browser transfer or runtime performance):

| Route | Linked JS | Linked CSS | HTML |
|---|---:|---:|---:|
| index | 179 KiB | 7 KiB | 11 KiB |
| projects/riven | 178 KiB | 7 KiB | 9 KiB |
| projects/sahay | 178 KiB | 7 KiB | 9 KiB |
| resume | 170 KiB | 7 KiB | 5 KiB |
| showcase | 176 KiB | 7 KiB | 5 KiB |

Selected design-token contrast ratios (calculated independently of browser rendering):

| Foreground | Background | Ratio |
|---|---|---:|
| #181818 | #f5f4ef | 16.12:1 |
| #595951 | #f5f4ef | 6.42:1 |
| #2345ce | #f5f4ef | 6.78:1 |
| #ffffff | #2345ce | 7.46:1 |
| #1734aa | #e3e7f5 | 8.07:1 |
| #e0e5ff | #172b92 | 9.36:1 |
| #424b65 | #e3e7f5 | 7.01:1 |
| #595951 | #e0e5da | 5.51:1 |

These token checks do not replace automated axe scans or manual accessibility review.
