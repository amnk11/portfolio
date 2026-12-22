# Commercial remediation and independent reassessment

**Decision — interview for a bounded full-stack milestone.** I can now identify what to commission, inspect how a failure was handled and see how Aman proposes to hand over the work. I would still require a short paid milestone before assigning a business-critical system. The evidence supports a technically capable independent developer. It cannot establish a history of delivering for paying clients.

**Release blocked.** The [prior audit](../REVIEW.md) found an older homepage. The new [read-only checks](http.txt) returned 404 for the homepage, both project routes, HTML résumé and PDF. A fresh browser also saw 404. Vercel returned [DEPLOYMENT_NOT_FOUND](public.txt). Cause unknown. Do not circulate portfolio URLs until an authorized release passes the [public checklist](RELEASE.md). The public scores cannot be inferred from this local review. No push, deployment, project changes, applications or client messages.

## What a buyer sees now

- **First five seconds.** The existing mountain, wordmark, asterisk and hero actions remain. The pitch explicitly covers new web apps, MVPs, APIs, bug fixes and feature work. Services replaces GitHub in the small navigation row. Project and contact GitHub links remain. This trades one direct profile shortcut for a clearer answer to “Can you help me?”
- **Thirty seconds.** Work still jumps directly to Riven. Its concurrent test result precedes the first screenshot. The linked timeline includes a native keyboard disclosure showing actual assertions, pinned source and a successful CI job. It is a recorded check, with no backend simulation or live write. Sahay’s overview and protected demo are distinguished. The case separates device persistence, server sync and human action.
- **Engagement.** Four short editorial rows pair a buyer, problem and possible first delivery with evidence. Offline work is explicitly feasibility work. Contact proposes reviewing the brief, defining acceptance, sharing progress, demonstrating results and handing over setup notes. Deployment is separately scoped. No guaranteed delivery or availability.
- **Identity.** India, English, remote projects and project-specific hours are explicit. The confirmed internship title and contractor designation appear on the site and the download. Both résumés lead with project contributions. The PDF retains the supplied phone number only there, with no CGPA. Web and PDF include direct product and repository links. The earlier supplied PDF was replaced in the portfolio, leaving the Downloads original alone.
- **Implementation.** Static content remains server-rendered. CopyEmail is a small client component with a live status and manual selection fallback. Services uses a list of text rows. The existing gallery, transitions, framework, packages and project repositories stayed intact.

[Two-minute delivery example](DELIVERY.md) · [Three contact-free freelance samples](samples/README.md) · [Five Sahay issues and regression plans](SAHAY.md) · [Release checks](RELEASE.md)

## Before and after

Before captures are the original local audit’s record, not the missing public deployment. After captures come from the local production build. Viewport heights and capture scaling can differ.

| Page | Before | After | What to inspect |
|---|---|---|---|
| Home | [Phone](../home390-full.jpg) · [Desktop](../home1440-full.jpg) | [Phone](home390.jpg) · [Tablet](home768.jpg) · [Desktop](home1440.jpg) | Offer breadth and unchanged project priority |
| Work | [Phone](../work390.webp) · [Desktop](../work1440.webp) | [Phone](work390.jpg) · [Desktop](work1440.jpg) | Retry proof before image |
| Riven | [Phone](../riven390-full.jpg) · [Desktop](../riven1440-full.jpg) | [Phone](riven390.jpg) · [Tablet](riven768.jpg) · [Desktop](riven1440.jpg) | [Expanded test](retry1440.jpg) and limits |
| Sahay | [Phone](../sahay390-full.jpg) · [Desktop](../sahay1440-full.jpg) | [Phone](sahay390.jpg) · [Tablet](sahay768.jpg) · [Desktop](sahay1440.jpg) | Prototype wording and acknowledgment |
| Résumé | [Phone](../resume390-full.jpg) · [Desktop](../resume1440-full.jpg) | [Phone](resume390.jpg) · [Tablet](resume768.jpg) · [Desktop](resume1440.jpg) | Project evidence before roles |
| Contact | [Phone](../contact390.webp) · [Desktop](../contact1440.webp) | [Small phone](landing320.jpg) · [Desktop](landing1440.jpg) | Email before the process |

![Four service rows with evidence](services1440.jpg)

## Verification record

- [Production build](build.log) generated both project routes, homepage, résumé and metadata routes. [Lint, TypeScript and all eight tests](tests.log) passed. Three added regression checks protect service discovery, retry evidence, Sahay limits and résumé privacy.
- [Chrome log](browser.log) covers four pages at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels, reduced motion, no detected horizontal overflow and no console or page errors. At 390, 768 and 1440 the browser exercised Work, gallery zoom and Escape, both disclosures, 12 state rows, keyboard clipboard copy, manual fallback and byte-identical PDF download. Axe WCAG 2 A/AA and 2.1 A/AA tags returned no violations in 12 default page scans. This is not an accessibility certification.
- [Normal motion navigation](navigation.txt) checked Services, Riven retry and cross-page Contact at 320 and 1440. The initial internal iteration placed mail below the fold at 320 × 740. Moving contact actions above the process brought the email to y≈111. Work actions remained near y320 on the 390 phone and y300 on desktop, consistent with the baseline.
- Fourteen distinct local link destinations were checked against rendered route IDs or HTTP responses. Share image, sitemap, robots and icon returned 200. Canonicals and share URLs point to the configured origin, which currently fails publicly. [External checks](external.txt) returned 200 on 23 of 24 HTTPS destinations. LinkedIn returned 999 in HTTP and Chrome. Human access remains unresolved. Email links were inspected, no messages sent.
- PDFKit reported one page and seven link annotations matching the web destinations, including email. The rendered page was visually inspected. No phone was inserted in web content or freelance samples. The samples use actual screenshot regions excluding account sidebars. Dashboard imagery illustrates context, not proof of transaction counts.
- GitHub’s [verification job](https://github.com/amnk11/riven/actions/runs/50648274831/job/156283748524) at 3f568c3 reported success including the service integration step. Local test text matched the two assertions. Sahay’s public overview reached 200, worker 404 and zero fresh registrations. Its default branch remained master and inspected CI filters main. No Riven or Sahay test run, fault injection, protected session, load benchmark, physical device or assistive technology session was performed. No delivery, uptime or conversion data was collected.

## Scoring

Same subjective buyer rubric as the [baseline](../REVIEW.md). 0–39 serious problems, 40–59 weak, 60–69 promising but insufficient, 70–79 competitive, 80–89 highly compelling, 90–94 exceptional, 95–100 outstanding and extensively proven. Local evidence only. The overall rating in row 30 remains an independent judgment. Every index uses the original category IDs with equal weight within its set, zero elsewhere. Means rounded to one decimal. Deltas compare displayed scores. No measured conversion rates or external panel.

| Index | Categories | Weight each | Before | After | Change |
|---|---|---|---:|---:|---:|
| Overall Hireability | 5, 6, 7, 10, 11, 13, 16, 17, 21, 22, 26, 27, 30 | 1/13 | 67.6 | **75.6** | +8.0 |
| Freelance Readiness | 7, 13, 16, 17, 19, 22, 23, 26, 27, 30 | 1/10 | 62.6 | **73.5** | +10.9 |
| Technical Trust | 5, 6, 8, 9, 10, 11, 12, 13 | 1/8 | 76.9 | **78.1** | +1.2 |
| Commercial Credibility | 7, 13, 16, 18, 21, 22, 23, 26 | 1/8 | 62.9 | **70.5** | +7.6 |
| Portfolio Conversion Readiness | 1, 2, 4, 14, 15, 17, 20, 26, 27 | 1/9 | 68.4 | **80.3** | +11.9 |
| International Client Readiness | 13, 19, 21, 22, 23, 26, 27, 29 | 1/8 | 62.1 | **71.4** | +9.3 |
| Upwork Competitiveness | 4, 14, 15, 17, 21, 25, 26, 28 | 1/8 | 64.5 | **77.9** | +13.4 |

| # | Category | Before | After | Δ | Evidence |
|---|---|---:|---:|---:|---|
| 1 | Immediate professional clarity | 80 | 86 | +6 | New products and existing applications appear in the first pitch. |
| 2 | First impression | 76 | 79 | +3 | The buyer can choose Services immediately. Product detail still requires exploration. |
| 3 | Personal brand | 76 | 76 | +0 | The same recognizable hero and repeated-click observation remain. |
| 4 | Professional positioning | 63 | 78 | +15 | Independent full-stack role and bounded offers are clear. No established partnership history. |
| 5 | Technical credibility | 83 | 85 | +2 | Pinned test, job and precise limitations make the claim easier to check. |
| 6 | Engineering depth | 82 | 82 | +0 | The underlying state and transaction design did not change. |
| 7 | Product ownership | 74 | 76 | +2 | Riven responsibilities and Sahay contribution are clearer. Sole ownership remains unverified. |
| 8 | Frontend capability | 80 | 80 | +0 | The same editor and responsive gallery are demonstrated. |
| 9 | Backend capability | 80 | 81 | +1 | The named provider and worker handover make the boundary easier to inspect. |
| 10 | Full-stack capability | 82 | 82 | +0 | The same connected UI, API and database remain the core evidence. |
| 11 | Architectural judgment | 77 | 77 | +0 | The local queue and idle retry questions are still open. |
| 12 | Testing credibility | 75 | 82 | +7 | Two assertions, pinned source and a passing job sit together. Sahay CI still limits confidence. |
| 13 | Deployment credibility | 56 | 56 | +0 | No new deployment evidence. The worker failure remains. Public portfolio availability is a separate release gate. |
| 14 | Project relevance | 78 | 81 | +3 | Service rows connect existing work to founder and operations briefs. |
| 15 | Case-study effectiveness | 79 | 84 | +5 | Buyers can see the failure, test and handover without inferring external guarantees. |
| 16 | Commercial relevance | 65 | 79 | +14 | Deliverables and typical client problems are explicit. Paid outcomes remain absent. |
| 17 | Service clarity | 44 | 82 | +38 | Four scoped offers with relevant references. The dashboard link relies on reported experience. |
| 18 | Business problem understanding | 71 | 76 | +5 | Duplicate intent and unacknowledged work have understandable consequences. |
| 19 | Communication clarity | 74 | 81 | +7 | Contact names inputs, next steps and exclusions. Communication quality in a real engagement remains unknown. |
| 20 | Copywriting quality | 74 | 80 | +6 | Technical labels give way to questions and specific claims. Case depth can still slow a general reader. |
| 21 | Trustworthiness | 72 | 76 | +4 | Prototype language and title alignment reduce ambiguity. Client verification is absent. |
| 22 | Reliability signals | 54 | 60 | +6 | A proposed milestone and handover reduce uncertainty slightly. They do not prove delivery. |
| 23 | Professional experience presentation | 69 | 73 | +4 | Confirmed intern title and contractor work are clearer. Duration and responsibility are unchanged. |
| 24 | Resume quality | 72 | 81 | +9 | Project-first, selectable one-page download matches HTML and narrows conflict claims. |
| 25 | Differentiation | 77 | 81 | +4 | The retry demonstration and operational distinction are now easy to reference. |
| 26 | Client objection handling | 42 | 68 | +26 | Review, scope, acceptance, updates and handover are explained. Costs, support and references remain open. |
| 27 | Contact accessibility | 80 | 85 | +5 | Email, keyboard copy and manual fallback are early. Mailbox delivery and LinkedIn are unresolved. |
| 28 | Upwork competitiveness | 61 | 73 | +12 | Three specific samples are ready to attach. No marketplace reputation inferred. Public URL remains unusable. |
| 29 | International client appeal | 50 | 72 | +22 | English, India and remote hours by agreement are explicit. Cross-border delivery is unproven. |
| 30 | Overall hireability | 68 | 75 | +7 | A buyer can define a paid first feature. Large unsupervised mandates still require earned evidence. |

## Original buyer objections · disposition

| # | Concern | Current response | Remaining requirement |
|---|---|---|---|
| 1 | Dead links | Public checks failed | Authorized release and fresh verification |
| 2 | Short professional history | A bounded milestone limits initial scope | Earn longer engagements |
| 3 | Degree commitments | Study dates and project-specific hours stated | Confirm capacity per brief |
| 4 | International overlap | India, English and remote work confirmed | Agree actual meeting times |
| 5 | References | Source and tests can be inspected | Earn permissioned references |
| 6 | Ownership | Riven implementation and Sahay contribution wording differ | Document collaborators and exact authored changes when appropriate |
| 7 | Communication | Proposed progress updates and walkthrough | Real examples of stakeholder communication |
| 8 | Scope drift | First milestone and observable acceptance | Document actual exclusions |
| 9 | Changes | Further work separately scoped | Agree changes on each engagement |
| 10 | Cost | Requests constraints first | Quote from the brief |
| 11 | Deadlines | Requests a deadline if relevant | Evidence of meeting commitments |
| 12 | Existing code | Debugging and regression offer plus evaluation experience | Reviewed inherited-code patch |
| 13 | Maintainability | Sample handover and release guide | Independent setup rehearsal |
| 14 | Reuse | No promise of transferring existing product code | Agree usage rights for commissioned work |
| 15 | Privacy | Dummy inputs requested, access checks linked | Review sensitive deployments independently |
| 16 | Duplicates | Concurrent test and limitation visible | Verify external side effects separately |
| 17 | Offline restart | Prototype label and issue report | Fix and retest on released devices |
| 18 | Conflicts | Explicit flagging, no merge claimed | Demonstrate operator resolution |
| 19 | Tests | Passing Riven job and Sahay test source | Sahay default-branch run |
| 20 | Rollback | Deployment guide linked | Restore rehearsal |
| 21 | Support | Follow-on work separately scoped | Agree actual support terms |
| 22 | Volume | No unmeasured scale promises | Workload-specific benchmark |
| 23 | Customers | Synthetic records labeled | Permissioned adoption evidence |
| 24 | Contact | Copy, fallback and email verified locally | Mail delivery and human profile check |
| 25 | Titles | User-confirmed Intern and separate contractor role | Confirm public parity after release |

**Priority.** Restore verified public access first. Use the contact-free samples for matching briefs in the meantime. Next, earn one reviewed delivery with agreed acceptance, a handover and permission to share what changed. That would address the largest remaining buying risk more directly than another design pass.
