# Aman Kumar portfolio review

[Desktop before](before1440.webp) · [Desktop after](after1440.webp) · [Mobile before](before390.webp) · [Mobile after](after390.webp)

| Page | Desktop | Mobile |
| --- | --- | --- |
| Riven | [1440](riven1440.webp) | [390](riven390.webp) |
| Sahay | [1440](sahay1440.webp) | [390](sahay390.webp) |
| Authentication | [1440](authentication1440.webp) | [390](authentication390.webp) |
| Résumé | [1440](resume1440.webp) | [390](resume390.webp) |

## Audit and decisions

The previous Next.js App Router page put About, a skills matrix, an internship and a process pitch ahead of work. A visitor had to open a modal to investigate a project. Riven’s source link led to a profile. The centered headings, capability counts and decorative previews gave unrelated claims equal weight. The floating navigation competed with mobile content. Client-side motion, manual scrolling and modal state added work to a mostly static page.

- Kept Next.js 16, React 19, TypeScript, Tailwind, Bun, both typefaces, the original mountain JPEG and the emerald asterisk. Used a preloaded responsive image and CSS for the brief entrance. Removed unused motion and UI dependencies.
- Put work first after the hero. Kept the internship, skills with examples, education and email. Dropped process, FAQ, redundant claims and the previous restaurant project. No standalone notes without original articles.
- Shared typed content drives the homepage, résumé and three statically generated project routes. Project actions are real links. Source references go to implementation files. No custom client components. Added canonical metadata, sitemap, robots, favicon and a social image rendered from the hero.
- Created a résumé from the supplied details because the portfolio contained no résumé file. Review the [one-page PDF](../public/aman-kumar.pdf) before distribution. The PDF is a print snapshot of /resume with public link destinations. Regenerate it when content changes.
- Replaced public landing-page imagery with authenticated local captures at desktop and mobile widths. Riven shows a five-field project inquiry and the dashboard after two synthetic submissions through its API. Sahay shows the final review and the origin dashboard after dispatch to a seeded destination. Screenshots use WebP, responsive picture sources and full-resolution desktop links. The Sahay dashboard is cropped to its referral list.
- First review found crowded headings, tiny Sahay mobile content, duplicate navigation landmarks and mismatched source link labels. The next pass loosened tracking, used mobile-specific Sahay imagery, corrected labels and added an expandable table of legal transitions. A final crop adjustment preserved the whole button. Repeated Chrome captures after changes.

## Evidence and limits

**[Riven](https://github.com/amnk11/riven) · local 3f568c3** — [live](https://www.rivenforms.in/). The editor page and flow canvas show visual ordering and branching. The submission service and validator show server-side path validation, optional attempt-ID locking, upload checks and transactional delivery records. Better Auth feeds the tRPC context on Express. The worker uses pg-boss. The Drizzle directory contains numbered SQL migrations. Release tests cover hidden fields, ownership and duplicate writes. DEPLOYMENT.md describes process boundaries. Hosting providers for the API and worker, live queue health, delivery rates and uptime were not verified.

**[Sahay / Orion](https://github.com/amnk11/orion) · local 8e824c4** — [live](https://sahaycare.vercel.app/). The domain types and transition table confirm 12 states. The web app contains a Dexie queue, Serwist API cache exclusions and retry logic. Express processes patient and handoff creation in batches. Standard routes check roles and batch sync checks session and facility. The Drizzle handoff transaction includes events and outbox jobs. SMS delivery is mocked. Counted 167 simple test declarations in tracked test files. This is a source count only. Neither 161 passing tests nor any other passing total was published. No claim of clinical use, compliance, complete offline operation or real notification delivery.

**[Authentication](https://github.com/amnk11/authentication) · public snapshot ff0b1f4** — inspected model, routes, service and middleware. Verified bcrypt, email checks, bearer authentication, role guard, refresh digest comparison and replacement, and logout clearing the refresh field. No evidence for per-device sessions, immediate access-token revocation, granular permission policies or an automated security suite. No security certification implied.

Internship and education are user-supplied. Repository history supports Aman’s contributions. No traffic, business outcomes or performance gains attributed to the projects. Suggested next steps in the case studies are proposals.

## Verification

- Used the existing development server on localhost:3000 and a separate production server. Production build, ESLint, TypeScript and git diff whitespace check passed. No existing portfolio test suite. Added four production HTML regression tests. All four passed.
- Reproduce with `bun run build`, `bun run lint`, `bunx tsc --noEmit` and `node --test tests/*.mjs`. The tests read the Next.js build output.
- Chrome checked all five pages at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. No horizontal overflow, failed image decodes, page exceptions or console errors observed. Inspected representative captures. Tested Tab and Enter for skip navigation and the Sahay disclosure at 320px. Axe reported no violations on the five desktop pages. No physical-device, Safari, screen-reader or exhaustive manual keyboard audit.
- Internal routes, PDF, project links, implementation links and GitHub profile returned HTTP 200. LinkedIn returned 999 to automated requests. Retained the original URL. Mail address matches portfolio source. No message sent.
- [Lighthouse 13.9.1 mobile summary](lighthouse.json) from one local production homepage run before the authenticated screenshot update scored 100 for performance, accessibility, best practices and SEO. LCP 1.4 seconds, CLS 0. Field Core Web Vitals and deployed performance remain unknown.
- Ran isolated working copies without original environment files. Used local PostgreSQL databases, Drizzle migrations, fresh demo credentials and the Sahay seed script. Only temporary copies received configuration and dependency fixes. Created the Riven sample records locally. Completed a Sahay referral through the local UI with synthetic details. No real messages were sent. Original Git status snapshots matched after capture. Stopped the temporary servers and removed the copies and databases. No product test suites, push or deployment.

## Final design review

Subjective scores reflect the reviewed build. They are independent of Lighthouse.

| Category | /100 | Basis |
| --- | ---: | --- |
| First impression | 90 | Name and role read clearly against the landscape. Work still starts below the fold. |
| Visual identity | 92 | Original cabin, wordmark and asterisk remain recognizable across sizes. |
| Typography | 87 | Improved tracking and serif contrast. Small captions are secondary by design. |
| Composition | 85 | Riven leads at full width. Long case studies share a predictable rhythm. |
| Visual hierarchy | 89 | Compact authentication entry yields space to the two products. |
| Information architecture | 93 | One jump to work, directly linked cases and no modal detour. |
| Project presentation | 88 | Actual builder, review and post-action dashboards on two screen sizes. No live walkthrough of offline reconciliation. |
| Technical credibility | 90 | Source links, edge cases and explicit limitations. No new product test runs. |
| Copywriting | 86 | Concrete examples replace slogans. Case studies remain technical for general readers. |
| Recruiter usability | 90 | Résumé, dates, role and direct contact are easy to reach. LinkedIn remains unverified. |
| Freelance conversion | 78 | Clear email invitation and demos. No verified client outcomes or testimonials. |
| Responsive design | 88 | Seven widths and separate mobile captures. Physical devices remain untested. |
| Motion | 84 | Short entrance and native navigation respect reduced motion. Limited interaction feedback beyond links. |
| Accessibility | 87 | Automated checks clean and native controls tested. Assistive technology testing remains open. |
| Performance | 92 | Strong local results and static output. No deployed measurements. |
| Originality | 83 | Personal landscape and implementation stories stand out. The article template is conventional. |
| Code quality | 87 | Shared data and static routes simplify maintenance. PDF and state table require manual updates. |
