# Aman Kumar · Second design review

**Distinctive professional portfolio · 80.97/100 weighted UI/UX · 26/100 AI Aesthetic Index**

[Original independent review](../independent/REVIEW.md) · [Updated résumé](../../public/aman-kumar.pdf)

The largest improvement is the first decision after the mountain. The reader can choose the case, visit the product or inspect the repository immediately. The editor no longer looks like the only available control. Each study now asks a different question. The strongest is the retry timeline because the reader can trace one write through a failure and then open the relevant test.

The rest still looks more conventional than the opening. The dark editorial palette, two-column text and recurring primary actions remain familiar. Sahay explains offline behavior without a screenshot of a real conflict, and the gallery still requires users to discover its controls. A clean lab score supplies no evidence of hiring outcomes. The work falls short of the 85-point overall aspiration.

## Visual record

All comparison links lead to browser captures. The first file in each pair is the original. The second is the revision. The overview combines desktop, tablet and phone thumbnails.

| Page | 1440 × 900 | 768 × 1024 | 390 × 844 | Overview |
|---|---|---|---|---|
| Home | [Before](../independent/home1440.webp) / [After](after1440.webp) | [Before](../independent/home768.webp) / [After](after768.webp) | [Before](../independent/home390.webp) / [After](after390.webp) | [Compare sizes](after.jpg) |
| Riven | [Before](../independent/riven1440.webp) / [After](riven1440.webp) | [Before](../independent/riven768.webp) / [After](riven768.webp) | [Before](../independent/riven390.webp) / [After](riven390.webp) | [Compare sizes](riven.jpg) |
| Sahay | [Before](../independent/sahay1440.webp) / [After](sahay1440.webp) | [Before](../independent/sahay768.webp) / [After](sahay768.webp) | [Before](../independent/sahay390.webp) / [After](sahay390.webp) | [Compare sizes](sahay.jpg) |
| Authentication | [Before](../independent/authentication1440.webp) / [After](authentication1440.webp) | [Before](../independent/authentication768.webp) / [After](authentication768.webp) | [Before](../independent/authentication390.webp) / [After](authentication390.webp) | [Compare sizes](authentication.jpg) |
| Résumé | [Before](../independent/resume1440.webp) / [After](resume1440.webp) | [Before](../independent/resume768.webp) / [After](resume768.webp) | [Before](../independent/resume390.webp) / [After](resume390.webp) | [Compare sizes](resume.jpg) |

| Phone after Explore work, before | Phone after Explore work, revised |
|---|---|
| ![Original Work landing](../independent/work-tap.png) | ![Revised Work landing](work390.png) |

| Original screenshot tap | Revised screenshot tap |
|---|---|
| ![Desktop file opened from mobile](../independent/image-tap.png) | ![Phone capture in the dialog](gallery390.png) |

## Measured results

The comparison measures the distance from the top of the viewport to the top of the Riven case link immediately after Explore work settles. A positive distance within the screen requires no scrolling. The link is 50px tall.

| Screen | Before | After | Additional scroll to see the whole link now |
|---|---:|---:|---:|
| [Desktop](work1440.png) | 1,308px | 300px | 0 |
| [Tablet](work768.png) | 817px | 227px | 0 |
| [Phone](work390.png) | 1,208px | 320px | 0 |
| [Small phone](work320.png) | No baseline | 320px | 0 |

On the phone the link moved 888px closer. The original 1,208px figure described its position, not the minimum scrolling needed to reveal it. The older tablet layout already showed the link near the bottom. The revised one places it in the upper third.

- Production build, ESLint, TypeScript, Git whitespace check and five Node regression tests passed. The new test guards the order of project actions and prevents standalone WebP links.
- Chrome loaded all five routes at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. No horizontal document overflow or image decoding failures in that run. Axe reported no violations on the 15 baseline page/width combinations or the open builder dialog at four widths. [Browser output](browser.txt)
- [Interaction checks](interaction.txt) covered both home previews, mobile/desktop choice, next image, zoom, arrow panning, reset, Escape, focus restoration, Riven and return, and Sahay’s 12 expanded rows. Open states at [desktop](gallery1440.png), [tablet](gallery768.png) and [small phone](gallery320.png). The entrance ran normally at desktop and was suppressed under reduced motion. The first pass found an accessible-name mismatch on the zoom reset and an overlay obscuring controls. Both were corrected before the final run.
- [Gesture checks](gestures.txt) measured scroll movement under emulated touch and mouse drag. Also exercised keyboard opening and slide switching, close-button focus restoration from each case preview, section jumps and the direct retry address. The retry section reached the top within one pixel at both sizes. Native scrolling handles touch panning. Zoom uses buttons or keyboard. There is no custom pinch or swipe-to-switch gesture.
- [GitHub results](github.txt) show HTTP 200 for 20 destinations including implementation and test files. A successful HTTP response does not establish behavior of the remote software. No new product deployments, backend test runs, external messages or LinkedIn verification.
- [PDF before](../independent/resume-pdf.png) / [PDF after](resume-pdf.png). A4 print from the résumé route with absolute public links. Poppler rendered the page. pypdf confirmed one page, selectable text in reading order and nine link annotations. Actual ATS ingestion and recruiter comprehension remain untested. The PDF is a static print snapshot and needs regeneration when the résumé changes.
- [Mobile Lighthouse 13.9.1](lighthouse.json) on localhost scored 100 in performance, accessibility, best practices and SEO. LCP 1,429ms, CLS 0, total blocking time 0ms. One simulated run. The older [lab sample](../lighthouse.json) predates authenticated imagery. No performance gain is inferred. No production field data, physical device, assistive technology or Safari testing.

## Resolution of the original findings

Numbers match the original annotated plates.

| Finding | Status | Change or remaining gap |
|---|---|---|
| 1 · Navigation cues | Addressed | Outward arrows for external destinations in hero, downward arrows for local jumps. Résumé is a text action. |
| 2 · Role | Addressed | Brackets removed, local text shadow strengthened. Photo contrast remains crop-dependent. |
| 3 · Proposition | Addressed | Names both products and the constraint each solves. Preserved image, asterisk, scale, placement and motion. Optional alternative phone crop deferred. |
| 4 · Discovery | Verified | Title, contribution and direct actions precede large captures. See coordinates above. |
| 5 · Raw image exit | Verified | Native modal viewer, responsive first slide, variant toggle and visible exit. No application gallery dependency. |
| 6 · Sahay scale | Addressed | Full-width preview at tablet size, phone screenshot on narrow screens and early actions. Tall screenshots still occupy substantial space. |
| 7 · Wrapped GitHub action | Addressed | Tablet project copy and actions have their own row above the capture. No isolated source link at 768px. |
| 8 · Authentication label | Addressed | Removed category and third pill treatment. The logout question is the teaser. |
| 9 · Internship | Addressed | Role, employer and dates together with two contribution bullets. |
| 10 · Expertise | Addressed | Six stacked groups became three evidence rows across the available width. Other tools remain on the résumé. |
| 11 · Reference labels | Addressed | Direct editor, service and sync-test links replace decorative uppercase references. |
| 12 · Credential sequence | Addressed | Immediate answer followed by login, refresh and logout comparison. Separate labels on phone. No claim of immediate access revocation. |
| 13 · Identical article bodies | Addressed | Distinct structure and named code references. Shared navigation and a few explanatory columns remain. |
| 14 · Missing return path | Addressed | Offline storage, outgoing batch and response table distinguish success, duplicate, conflict, rejection and retry. |
| 15 · State disclosure | Preserved and verified | Redirection example is visible before the keyboard-operable 12-row table. |
| 16 · Screenshot evidence | Partial | Dashboard now sits next to the dispatched-versus-acknowledged explanation. No authentic offline conflict capture was available. |
| 17 · Résumé prose | Addressed | Contribution bullets written separately from case introductions. Experience and education near the top. |
| 18 · PDF hierarchy | Addressed | Single column, 11pt body, section rules, job dates and grouped skills. No invented outcomes. |

Other findings from the unnumbered review paragraphs and copy table were handled together. Riven retains a quieter warm mat, with the mobile mat removed. Its retry question now links directly to a timeline with the optional ID condition, commit, subsequent delivery work and release tests. About connects that observation to referral acknowledgment. Contact gives the email visual priority and places both profiles beside it. Selective italics remain in the work heading. The PDF and cases drop duplicated prompts and third-person audit phrasing. Unverified operating responsibilities, timelines, testimonials and clinical outcomes remain omitted.

## Independent scoring rubric reapplied

Subjective editorial judgment by the implementing assistant, without an external review panel. Same 25 criteria, weights, 0–100 range and thresholds. 0–39 poor, 40–59 generic or amateur, 60–69 unremarkable, 70–79 professional, 80–89 exceptional, 90–94 outstanding, 95–100 world-class.

| Criterion | Before | Now | Weight % | Reason |
|---|---:|---:|---:|---|
| First impression | 81 | 83 | 4 | Product names now anchor the unchanged scene. |
| Visual identity | 80 | 82 | 3 | Strong wordmark and the serif question echo each other. |
| Originality | 65 | 76 | 4 | Project-specific exposition, conventional overall shell. |
| Human design authenticity | 72 | 81 | 4 | Personal question tied directly to a tested behavior. |
| Art direction | 73 | 79 | 3 | Cleaner product reading order, still a sharp shift to bright interfaces. |
| Typography | 75 | 81 | 4 | Less formulaic italics and clearer résumé headings. |
| Color palette | 78 | 80 | 2 | Mint carries evidence and interaction cues. Little change to the base. |
| Layout and composition | 68 | 79 | 5 | Better tablet space use. Long vertical screenshots still dictate pace. |
| Visual hierarchy | 62 | 83 | 5 | All tested Work landings show actions. |
| Spacing and rhythm | 60 | 77 | 4 | Fewer empty columns, long Sahay scroll remains. |
| Project presentation | 72 | 83 | 7 | Genuine, inspectable screens. Missing a conflict capture. |
| Technical credibility | 82 | 86 | 6 | Named tests and conditional guarantees. No fresh product suite execution. |
| Content quality | 76 | 82 | 4 | Cases foreground behavior and limits. |
| Copywriting authenticity | 71 | 80 | 4 | Better first-person evidence. Some explanatory passages still read as documentation. |
| Navigation and discoverability | 65 | 85 | 5 | Shorter route to case actions and a direct retry jump. |
| Interaction design | 59 | 82 | 4 | Recoverable zoom and gallery navigation. No pinch-specific control or user study. |
| Animation quality | 75 | 76 | 2 | Restrained original motion and reduced-motion support. |
| Mobile responsiveness | 64 | 81 | 6 | Device-matched previews and usable actions, tested in emulation only. |
| Accessibility | 78 | 82 | 5 | Modal focus, keyboard checks and clean axe results. Screen-reader behavior unconfirmed. |
| Design system consistency | 80 | 83 | 2 | Consistent links and captions with varied case layouts. |
| Attention to detail | 66 | 80 | 3 | Captions clear of controls, precise link names, calmer PDF. |
| Memorability | 73 | 80 | 3 | Retry question and mountain offer two recall points. |
| Recruiter experience | 67 | 82 | 5 | One-page résumé, rapid case entry, no real timed hiring test. |
| Freelance client appeal | 60 | 69 | 3 | Clearer contact and visible product breadth. Little client-specific evidence. |
| Overall craftsmanship | 71 | 81 | 3 | Reusable gallery and purpose-specific case content, some manual maintenance. |

**Weighted total** = 8,097 / 100 = **80.97**, up from 70.51. Only technical credibility reached the corresponding aspirational category target. The largest remaining ceiling is the strength of evidence a reader can independently experience.

### AI Aesthetic Index

Higher means more template-like. Equal mean across the original six dimensions. This is a perception judgment, not a provenance detector.

| Dimension | Before | Now | Basis |
|---|---:|---:|---|
| Layout patterns | 61 | 35 | The cases diverge but two-column explanations remain common. |
| Visual styling | 42 | 34 | Familiar dark surfaces and capsule navigation retained. |
| Copywriting | 33 | 21 | Specific problems and fewer interchangeable labels. |
| Imagery | 18 | 18 | Same authentic captures and mountain image. |
| Component repetition | 75 | 26 | Three different explanations replace the four-box sequence. |
| Lack of personal identity | 35 | 22 | A technical question tied to Aman’s implementation now interrupts the gallery. |

**44 → 26**. The site still shares visual conventions with other developer portfolios. Further decorative changes would be a poor way to reduce this score.

## Hiring perspectives and remaining work

| Reader | Decision forecast | What would materially help |
|---|---|---|
| Recruiter, 15 seconds | More likely to shortlist for an early-career screen. | Verify that a recruiter can find the degree dates, internship and flagship contribution in a timed session. |
| Senior engineer, two minutes | Likely to follow the transaction and test links. | Show a reproducible retry and its observed result if a safe demo becomes available. |
| Engineering manager | Likely to ask about failure recovery and ownership. | Document verified operating responsibilities without assuming them. |
| Founder | Clearer evidence of product breadth. A conversation is plausible. | Clarify the boundary of public demos and authenticated workflows. |
| Freelance client | Email is obvious. Confidence remains dependent on fit. | Add one real delivery example with permission when available. |

**P0** no observed blocking defect. **P1** validate on real touch devices and with assistive technology before treating the gallery as fully verified. **P2** capture a genuine offline-to-synced or conflict comparison when feasible and conduct a timed résumé review. **P3** evaluate further phone cropping only if it improves the composition. No push or deployment performed.
