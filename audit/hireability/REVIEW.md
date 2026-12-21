# Would I put Aman Kumar on a paid project?

**Hiring decision · Interview for a bounded full-stack assignment. Offer a paid first milestone if the conversation confirms availability and ownership. Do not award an open-ended production rebuild on this evidence.**

**Overall Hireability 67.6/100 · Technical Trust 76.9 · Commercial Credibility 62.9**

This assessment concerns the current local portfolio. It is a simulated buying decision, with no observed lead, hiring, conversion or revenue data. The scores measure the evidence available to a selective buyer. They are not a rating of Aman’s potential.

## 1. The commercial problem

Aman can show me what happens when a customer presses Submit twice. I still cannot tell what happens after **I** send him a brief. Those are separate buying questions. The portfolio answers the first with unusually checkable engineering evidence. The second ends at an email address.

**The immediate blocker is distribution.** During this review, [the public site](https://amnk11.vercel.app/) showed Riven, Auth System and Savorly. Its Riven source action pointed to the general GitHub profile. The public equivalents of the local Riven case, Sahay case and résumé each returned **404**. A proposal linking to one of them would undermine the very competence it was meant to establish. [HTTP record](public-check.txt) · [Published work section](repeat1.webp) · [Published text](deployed.txt). I would withhold those links until a separately authorized release passes an anonymous check. This audit made no deployment.

**Second blocker for offline bids.** The deployed Sahay site tried to register a service worker that returned 404. Chrome reported zero registrations on a fresh visit. I reproduced the HTTP result independently. This does not invalidate the queue implementation or demonstrate loss of data. It prevents using this deployment as evidence of a reliable offline restart. See [browser observation](followup.log) and [HTTP record](public-check.txt).

**Best-supported positioning** — competent full-stack developer with evidence of independent product engineering, particularly around forms, handoffs and data integrity. More convincing than a generic React profile. The student label misses the depth of the work. “Trusted software development partner” would require evidence of predictable delivery, change management and support for someone else’s business.

**Suggested positioning, preserving the existing hero**

> I build web applications for teams that collect and act on information. My work includes branching forms, dashboards and referral workflows that can save entries when a connection drops.

Follow with a short link to the retry example. Keep the cinematic identity. The commercial issue is specificity and proof.

### My purchasing decision

| Responsibility | Decision | Condition |
|---|---|---|
| Schedule a call | Yes for a workflow or integration brief | Ask Aman to trace a single failure from UI to database and show the test. |
| Shortlist over alternatives | Yes over comparable frontend-only applicants | Against a strong delivery record, domain fit and a paid trial would decide. |
| Entrust a project | Yes, a vertical slice | Written acceptance criteria, a demo and handover at the first milestone. |
| Existing codebase | Yes, a scoped pull request | Start with reproducible behavior, regression test, review and rollback notes. No unreviewed critical release. |
| Architecture | Yes for module boundaries and data flow | Review wider infrastructure, migration and availability commitments with the team. |
| Authentication | Established library integration and role checks with review | No mandate to design bespoke identity infrastructure or certify security. |
| Database | Yes for a bounded schema, migration and transactional workflow | Require a representative staging migration and restore plan before production data changes. |
| Deployment | Staging with oversight | No sole on-call, regulated data or uptime responsibility without operational history. |

## 2. Evidence boundary

**Verified in this audit.** Chrome 159 rendered the current homepage, both case studies and résumé at 1440 × 900 and 390 × 844. I used the local development server and existing production build. An initial capture stalled, so I repeated the page review on the local production server. The current site has four pages. Older reports cover a removed Authentication API route and an earlier résumé. I did not carry their scores or project count forward.

- [Home text](read-home.txt) · [Riven text](read-riven.txt) · [Sahay text](read-sahay.txt) · [Résumé text](read-resume.txt). Full-page comparisons below are reduced captures. The text files preserve the visible paragraphs.
- [Browser journey](journey.log) and [additional interactions](browser.log) record Work, Contact, the Riven gallery, Sahay’s 12-row disclosure and a matching PDF download. The supplied PDF is one page and includes a phone number. Its contact and product links were inspected. No messages, registrations or applications were submitted.
- [20 external HTTP checks](checks.txt) gave 19 successful responses and LinkedIn 999. The latter is inconclusive for a human visitor. HTTP success says nothing about the correctness of an entire product. Early public-page visits had timeouts. Longer retries reached [Riven’s second step](studio.webp) and [Sahay’s login](staff.webp). No timing benchmark is inferred.
- Public GitHub metadata and anonymous HEAD checks confirmed [Riven at 3f568c3](https://github.com/amnk11/riven/tree/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661) on main and [Orion at efe4705](https://github.com/amnk11/orion/tree/efe4705774babdeed70c00de6f5b353af755af84) on master. Local Riven matched. Local SIH had another HEAD and pre-existing working changes. After an archive fetch failed, I compared the public recursive tree’s TS, TSX, JS, SQL, JSON, YAML (.yml) and Markdown blob IDs with local files, allowing CRLF normalization. [Comparison output](revision-differences.txt) reports the commit, an untruncated tree and no differences for those remote entries. This does not establish equality of all files or the deployed revision.
- Historical context from the [original audit](../REPORT.md), [independent review](../independent/REVIEW.md) and [refinement review](../refinement/REVIEW.md). Prior isolated demo runs support screenshot provenance. The current pass used live public interactions and read-only implementation review. It did not rerun private workflows, migrations, backend suites, fault injection, a security assessment, load tests or disaster recovery.

**Self-reported, not independently certified.** DataAnnotation contracting, Bret Innovation training, specific responsibilities, degree dates and individual ownership. The public projects and commit history support substantial involvement. Commit authorship does not establish sole responsibility, a paying customer or delivery on deadline.

**Unknown.** Paid customer adoption, conversion, traffic, revenue, performance in the field, code review by a customer, availability, overlap hours, references, contractual practices, support history and actual response times. Absence of evidence carries weight in a buying decision. It is not evidence of dishonesty.

| Current page | Desktop | Phone |
|---|---|---|
| Home | [Full](home1440-full.jpg) | [Full](home390-full.jpg) |
| Riven | [Full](riven1440-full.jpg) | [Full](riven390-full.jpg) |
| Sahay | [Full](sahay1440-full.jpg) | [Full](sahay390-full.jpg) |
| Résumé | [Full](resume1440-full.jpg) | [Full](resume390-full.jpg) |

## 3. Five seconds, thirty seconds, then contact

![Phone journey with identity, project actions and contact marked](decision.jpg)

**1 · Five seconds.** Name yes, full-stack role yes, contact yes. The project names and two constraints give a reason to stay. A viewer can infer data collection and unreliable connectivity. The specialty is implicit. A founder cannot yet tell whether Aman takes over existing products, builds MVPs, works independently or is mainly looking for employment. Difference is partial. “Full-stack developer” would fit hundreds of candidates. Following a repeated submission all the way to an integration record is the distinctive part.

**2 · Thirty seconds comparing ten portfolios.** This is a simulated path, not a stopwatch study. At 0–5 seconds I see the two products. At 5–12 I choose Explore work. The Riven case action begins about 300px below the viewport top on desktop and 320px on phone after the jump. The case, live site and repository are all immediately available. At 12–22 I see a real editor and the specific editor/API/worker contribution. At 22–30 I either follow one link or keep scrolling. A product founder has enough to investigate. A general buyer has to infer what to commission. A buyer following Visit Riven can spend the rest of the time on a separate product homepage. A buyer following Sahay can reach a staff gate.

**Attention costs.** A large editor repeated on the case page, a second decision among three destinations, a long phone review capture, six separate skills references with uneven relevance and a résumé that again opens with code evaluation. The retry proof sits below a full screenshot. Put a one-sentence result beside the Riven action and label the no-login preview. Let someone who never reads code understand why the result matters.

**3 · Contact.** [Desktop](contact1440.webp) and [phone](contact390.webp) show a readable email address, LinkedIn and GitHub. The phone mail link measured 44px high. The top Contact link, project-page contact links, résumé and footer conventions make escape easy. The underlying mailto destination matches the PDF. I did not test mailbox delivery. The live older site has a copy button the current local version lacks. The PDF’s public phone number merits a deliberate privacy decision before release.

**Recommendation.** Keep direct email primary. Restore a copy action for webmail users. Put one relevant invitation at the end of each case. Example for Riven: “Losing submissions or sending the same record twice? Email me the current flow, what should happen and one example using dummy data.” If Aman adopts the practice, add “I’ll reply with the questions I need answered and a proposed first milestone.” Publish real availability and overlap only when known. Use LinkedIn as backup. No mandatory form, calendar gate, response-time badge or request for credentials. Offer a call after a fit check. Measure actual qualified replies by source and how many lead to a useful scope discussion before adding a funnel.

## 4. The projects under technical scrutiny

![Live branching preview, Sahay staff login and older deployed portfolio](proof.jpg)

**4 · Riven** reached a website-specific prompt after selecting Website and continuing. [Desktop](studio.webp) · [Mobile](repeat2.webp). **5 · Sahay** explained the workflow but led to staff sign-in. [Public page](care1440.webp) · [Phone login](portal390.webp). **6 · The deployed portfolio** still presents different evidence. None of these captures proves paid use.

### Riven — would I believe he could build my SaaS?

**Yes for a focused product slice.** The persuasive chain is editor → rule evaluation → validated response → recoverable delivery. A frontend specialist can show an attractive editor. An engineer who shows why a retry creates one delivery record gives me a reason to interview. The public preview is a bounded demonstration. I did not authenticate to verify the editor, dashboard, paid accounts or live external writes.

| Finding and implementation | Commercial interpretation and limit |
|---|---|
| [Landing specimen](https://github.com/amnk11/riven/blob/main/apps/web/components/landing/Specimen.tsx) and [actual editor](https://github.com/amnk11/riven/blob/main/apps/web/app/dashboard/forms/%5Bid%5D/page.tsx) are separate. The editor uses drag sensors, field ordering, classic and flow modes and save status. | Strong interactive frontend evidence. Do not imply the marketing preview publishes forms. The editor route is roughly 1,000 lines. Dense local orchestration increases change-review burden. Ask for one edit plus regression demonstration. |
| [Express server](https://github.com/amnk11/riven/blob/main/apps/api/src/server.ts), [tRPC routes](https://github.com/amnk11/riven/blob/main/packages/trpc/server/routes/form/route.ts), [input models](https://github.com/amnk11/riven/blob/main/packages/trpc/server/routes/form/model.ts) and [validator](https://github.com/amnk11/riven/blob/main/packages/services/form-submission/validate-answers.ts) separate request parsing from branch logic. | The server checks types, selections and which questions were visited. Valuable for conditional onboarding where irrelevant mandatory fields would block completion. Shared types alone cannot prove editor and server always agree. |
| [Better Auth](https://github.com/amnk11/riven/blob/main/packages/auth/index.ts), [request context](https://github.com/amnk11/riven/blob/main/packages/trpc/server/context.ts) and [submission service](https://github.com/amnk11/riven/blob/main/packages/services/form-submission/index.ts) show session resolution, publication and ownership checks. | Good evidence for ordinary account-backed features. Context uses a loose header cast and catches session lookup errors as an absent user. Ask how operators distinguish a session dependency failure from a signed-out visitor. No assurance of comprehensive isolation. |
| [Browser attempt ID](https://github.com/amnk11/riven/blob/main/apps/web/components/public-form/usePublicFormEngine.ts#L235-L236), [unique index](https://github.com/amnk11/riven/blob/main/packages/database/models/form-submission.ts#L24), [transaction](https://github.com/amnk11/riven/blob/main/packages/services/form-submission/index.ts#L25-L90) and [concurrent test](https://github.com/amnk11/riven/blob/main/packages/services/qa/release.integration.ts#L142-L152). | **Best proof.** The browser keeps an ID in a ref. The service serializes matching attempts and records delivery intent in the same transaction. The test submits concurrently, expects matching response IDs and one integration row. It does not promise deduplication with new IDs, across a reload or exactly-once provider effects. |
| [pg-boss worker](https://github.com/amnk11/riven/blob/main/packages/services/integrations/pgboss.ts#L28-L63), [engine](https://github.com/amnk11/riven/blob/main/packages/services/integrations/engine.ts#L74-L86) and [registry](https://github.com/amnk11/riven/blob/main/packages/services/integrations/providers/registry.ts). | Expired claims, bounded processing, delayed retries, reauthorization states and backlog logging show operational thought. Google Sheets is the registered delivery provider I found. Describe that integration by name. Recovery after a provider accepts a write but confirmation fails remains a question. |
| [Migrations](https://github.com/amnk11/riven/tree/main/packages/database/drizzle), [release guide](https://github.com/amnk11/riven/blob/main/DEPLOYMENT.md), [CI](https://github.com/amnk11/riven/blob/main/.github/workflows/ci.yml), [successful verification job](https://github.com/amnk11/riven/actions/runs/50648274831/job/156283748524). | GitHub reported frozen install, types, lint, tests, migration, service integration, build, smoke and dependency-audit steps successful at 3f568c3. [Job record](ci-detail.txt). A previous run failed. CI is stronger than a badge but not production monitoring. The guide separates local restore work from managed recovery and live-provider checks. |
| [README](https://github.com/amnk11/riven/blob/main/README.md) documents package boundaries, setup, worker and proprietary licensing. | Useful handoff evidence. The source is inspectable. Do not sell code reuse as included. Clarify ownership and third-party dependencies for any new commission. |

**Underused proof.** Show a two-minute reproduction using synthetic input, two submissions with one attempt ID, the single recorded delivery and the test assertion. Name the deployment boundaries and one rollback decision. Link to a specific successful run. Say exactly which parts Aman personally operated. Avoid claims about users, lower costs, uptime, conversion, external delivery success or migration safety based solely on the repository.

### Sahay — does it exceed CRUD?

**Yes.** A field worker’s device can remember a request while the receiving team has yet to see it. A record can reach a server twice, or arrive after the business state changed. These are two independent problems. The case’s opening questions are more persuasive than its list of technologies.

| Finding and implementation | Commercial interpretation and limit |
|---|---|
| [README](https://github.com/amnk11/orion/blob/master/README.md), [domain table](https://github.com/amnk11/orion/blob/master/packages/domain/src/handoff-state-machine.ts) and [standard routes](https://github.com/amnk11/orion/blob/master/apps/api/src/modules/handoffs/handoffs.routes.ts). | Modular service and shared domain rules model 12 states, including redirection and terminal closure. Origin and destination roles have different tasks. Good analogue for inspection, dispatch or approvals. The README explicitly calls it a synthetic prototype. No clinical or regulatory endorsement. |
| [Local database](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/db.ts), [queue writes](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.ts#L139-L183) and [confirmation UI](https://github.com/amnk11/orion/blob/master/apps/web/app/%28dashboard%29/app/new/confirm/page.tsx). | IndexedDB via Dexie and a client mutation ID separate local progress from server status. The inspected path adds the handoff and queue item in separate awaited operations. I saw no enclosing Dexie transaction there. Demonstrate recovery if the second write fails or make the pair atomic. This is a review concern, not a reproduced loss. |
| [Sync engine](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.ts#L34-L136) and [connectivity monitor](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/connectivity.ts). | Oldest-first due mutations, applied/duplicate reconciliation, conflict flags, terminal failures and bounded exponential delay. A future retry timestamp alone does not wake a queue. I found triggers on load, connection changes and new actions. Prove eventual retry while continuously online and idle. Show conflict review separately from automatic merging. |
| [Batch route](https://github.com/amnk11/orion/blob/master/apps/api/src/modules/sync/sync.routes.ts), [batch service](https://github.com/amnk11/orion/blob/master/apps/api/src/modules/sync/sync.service.ts), [handoff service](https://github.com/amnk11/orion/blob/master/apps/api/src/modules/handoffs/handoffs.service.ts). | Session-derived facility, per-item results, idempotency checks, PostgreSQL transaction for handoff, event and outbox. The envelope accepts loosely typed payloads and service arguments use any. Ask for discriminated payload schemas, typed errors and tests aligning online and offline permissions. No claim of a working bypass. |
| [Outbox worker](https://github.com/amnk11/orion/blob/master/apps/api/src/workers/outbox.worker.ts#L30-L31), [migrations](https://github.com/amnk11/orion/tree/master/packages/database/migrations), [unit tests](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.test.ts) and [offline browser spec](https://github.com/amnk11/orion/blob/master/apps/web/e2e/offline.spec.ts). | Mock SMS and explicit test fixtures are credible prototype boundaries. Browser spec attempts offline creation, reload, reconnect and a one-row check. Files are evidence of test design, not a passing total. Do not pitch live notifications or sensitive production data handling. |
| [CI lines 1–7](https://github.com/amnk11/orion/blob/master/.github/workflows/ci.yml#L1-L7), [staging](https://github.com/amnk11/orion/blob/master/.github/workflows/deploy-staging.yml) and [public run sample](ci.txt). | Both workflows target main while the default is master. CI defines tests and Playwright, but the workflow-specific query returned no runs. Recent update jobs are not the application suite. Staging refers to external deployment triggers. Align branches, record a successful run and document what actually deploys. |
| [Serwist configuration](https://github.com/amnk11/orion/blob/master/apps/web/next.config.js), [worker source](https://github.com/amnk11/orion/blob/master/apps/web/app/sw.ts) and [live check](public-check.txt). | Configuration targets public/sw.js and excludes API responses from caching. The deployed file returned 404. Verify generation, serving and registration on a fresh profile, then test a cold offline reload and subsequent sync using synthetic data. Root cause unknown. |

The strongest nontechnical demonstration would show a draft saved with no connection, the same item after reconnect and a separate acknowledgment by another role. Keep a single visible demo identifier throughout. Today’s screenshots show review and dispatch. They cannot establish that recovery sequence. Use the word **prototype** on first mention and distinguish what is implemented from what the public deployment demonstrates.

## 5. Ten buyers, ten different decisions

Subjective simulations for the **local** version assuming the buyer reaches it. H, M and L mean high, medium and low inclination or confidence. Shortlisting means retaining the candidate for comparison. Contact means taking the next step. Neither is a measured probability. Reliability refers to delivery confidence for that particular job.

| Buyer | First impression and strongest proof | Doubt and missing evidence | Competence / reliability | Shortlist / contact | Single most useful change |
|---|---|---|---|---|---|
| Nontechnical startup founder | Can turn questions into a working intake flow. Branch preview makes it tangible. | Unsure who decides scope. No sample first release. | H/M | M/M | Show the smallest working version and what was deferred. |
| Technical SaaS founder | Thinks across boundaries. The competing requests test earns attention. | Can I inspect delivery failures? No demonstrated operator recovery. | H/M | H/H | Show an integration failure and actual recovery limits. |
| US small business | Forms and reporting sound relevant. Bret mentions sales charts. | No example of replacing my spreadsheet or practical meeting window. | M/L | L/L | Demonstrate one synthetic inquiry arriving in Sheets and say when discussions are possible. |
| Upwork buyer comparing 50 | One specific retry example beats another stack list. | Broken published case links kill a quick check. No assumed reviews in this scenario. | H/M | M/L | Put the relevant test and screenshot directly in a platform sample. |
| Agency owner | A plausible subcontractor for React and Express. Debugging in isolated environments matters. | Unknown review etiquette, availability and handover quality. | H/M | M/M | Show a small reviewable patch with reproduction and release notes. |
| CTO hiring freelance | Transaction boundaries and role rules justify a screen. | Offline build and automation gaps raise release questions. No restore evidence. | H/M | H/M | Link a passing release check for the actual default branch and describe what it exercises. |
| MVP founder | Riven looks like a coherent product with several connected surfaces. | No demonstrated prioritization against a delivery constraint. | H/M | H/M | Offer one paid vertical slice with observable acceptance criteria. |
| Existing app redesign buyer | Strong personal presentation, editor and phone gallery. | No inherited UI before/after, compatibility or regression record. | M/L | L/L | Show a real existing-screen change with preserved behavior and keyboard checks. |
| Backend and API team | Submission handling is more persuasive than REST in Skills. | One concrete destination. Unknown behavior under remote outages. | H/M | H/H | Trace a failed Sheets delivery through retry and terminal status. |
| Offline app founder | The two statuses match a real operational pain point. | Worker 404 and no public cold restart proof. | H/L | H/M | Record a fresh install, offline reload, queued write, reconnect and acknowledgment on a verified build. |

## 6. What I would buy

| Capability | Evidence available to the buyer | Boundary of a credible sale |
|---|---|---|
| SaaS MVP | Riven creator, respondent and submission paths | One end-to-end feature. No evidence of billing, onboarding customers or running a subscription business. |
| Full-stack apps | Editor → typed API → database → worker | Strongest fit. Ownership of every component still merits a walkthrough. |
| Custom dashboards | Riven results plus reported Brand and Retail components | Sell filters and records views. No demonstrated business intelligence program. |
| API integrations | Sheets destination and delivery records | Quote a named destination after reviewing its API. Multiple providers remain unproven. |
| Authentication | Better Auth session context, ownership checks, Sahay role restrictions | Integrate established identity tools with reviewed permissions. No standalone security consultancy. |
| Database-backed applications | Migrations, locking and multi-record transactions | Good fit for transactional workflows. Large live migrations require more proof. |
| Existing application improvements | Reported defect reproduction and cross-layer debugging | Start with diagnosis and a regression-tested fix. No evidence of managing a legacy rewrite. |
| Responsive frontends | Local phone journey and live Riven branching | Credible feature work. A desktop builder screenshot does not establish mobile editing parity. |
| Backend services | Express handlers, submission service, queue consumers | Bounded services and retry logic. Capacity and availability commitments untested. |
| Deployment and support | Two reachable front doors, Riven release instructions and CI | Staging handoff under review. No basis for on-call coverage or uptime promises. |

**Yes to a short services section.** Replace part of the technology inventory with three linked sentences beside Work. The site already explains implementation choices. It leaves buyers to infer who they help, what a first delivery contains and how to ask for it. These are proposals to offer only if Aman accepts the scope.

| Specialization and buyer | Problem | Proposed first deliverable | Proof | Ask the buyer for |
|---|---|---|---|---|
| Intake MVP for a SaaS founder | Different answers require different follow-ups | One branching form, validated storage and a restricted results view | Riven editor, validator, ownership checks | A sample questionnaire and who needs access |
| Workflow integration for an operations team | Staff copy submissions into a tracker | One destination, a mapping, retry test and documented failure behavior | Riven Sheets worker, Bret dashboard experience | A redacted input and desired output row |
| Offline feasibility prototype for a field team | Staff need to record work before connectivity returns | A device-specific capture and replay experiment with visible pending and conflict states | Sahay queue and separate handoff lifecycle | Device, offline duration and rules for conflicting edits |

Keep the third explicitly experimental until the deployment check passes. Dashboard work fits the second offer. A scoped debugging engagement can be proposed in response to a specific defect. Neither needs another homepage category.

**Why Aman over another TypeScript applicant?** He can demonstrate two distinctions that matter after a happy-path demo ends. A second request may represent the same intent. A synchronized record may still need human action. The first has a concurrency test and the second has explicit workflow rules. Those are concrete interview topics that a list of frameworks cannot distinguish. There is no market sample here to estimate how rare these skills are. The best specialization is intake and handoff software where retries, permissions and status matter.

## 7. Trust ledger and buyer objections

The strongest checks are independent of the prose. A buyer can change a preview answer, inspect the transaction, read its test and inspect a CI run. Local demo labels and candid future work help. I saw no obvious fabricated testimonials, invented customer counts or senior title in the current pages. That is a content observation only. The résumé, GitHub identity and local contact agree on the developer. The deployed internship title and local trainee title warrant reconciliation against the actual record. The supplied PDF’s conflict reconciliation wording suggests more than the inspected flag-for-review behavior. Align the claim before using it to sell automatic resolution.

A permissioned reference from a supervisor, a public review exchange, a dated issue linked to a patch or a reproducible test recording would each answer a different trust question. Use evidence that can be shared legitimately. Keep contractor material confidential. A product screenshot cannot substitute for a customer reference.

| Objection | Relevance | Mitigating evidence | Still missing | Honest response |
|---|---|---|---|---|
| 1. Is the proposal link broken? | Critical today | Local cases exist | Public parity | Check every proposed URL anonymously after an authorized release. |
| 2. Short employment record | High for broad mandates | Two reported roles | Sustained delivery | Begin with a paid, independently useful feature. |
| 3. Degree commitments | Conditional on schedule | Expected graduation disclosed | Weekly capacity | Give actual capacity for the proposed dates. Student status alone proves no conflict. |
| 4. International overlap | High for synchronous teams | Direct email | Working hours | Publish a truthful timezone and overlap window. |
| 5. No client references | High for larger awards | Inspectable demos | Third-party delivery account | Request a specific approved reference after real work. |
| 6. What did you personally build? | High for Sahay | First-person contribution statements | Precise ownership by module | Link authored changes and credit collaborators. |
| 7. Can you explain progress? | High for remote work | Readable case studies | Example status update | Show a sample with completed work, blockers and next decision. |
| 8. Will the scope drift? | High for MVPs | Future work separated | Acceptance and exclusions | Agree the smallest testable result in writing. |
| 9. What happens to change requests? | High for fixed scopes | No direct proof | Decision process | Record tradeoffs and obtain agreement before expanding scope. |
| 10. Can you estimate cost? | Relevant once requirements exist | Features can be separated | Estimate assumptions | Quote one milestone after reviewing sample inputs. |
| 11. Can you meet deadlines? | High | Dated roles and commits | Planned versus actual delivery | Share a real milestone history when permitted. |
| 12. Can you inherit my repo? | High for agency work | Reported defect reproduction | Reviewed patch in existing code | Show a public reproduction, test and narrow diff. |
| 13. Can another developer maintain it? | High | Shared packages and migration files | Clean setup by someone else | Have a reviewer run a handoff guide from scratch. |
| 14. May I reuse this code? | Relevant to reuse only | Public source, Riven ownership terms | Permission for client reuse | Clarify original work and usage rights before promising reuse. |
| 15. Can you guard private records? | Critical for sensitive data | Session and facility checks | Independent review and operational controls | Use synthetic data and require qualified review for sensitive deployments. |
| 16. Will retries create duplicates? | High | Riven concurrent attempt test | Remote side-effect behavior | Demonstrate the failure boundary at the destination. |
| 17. Will offline work survive restart? | Critical for field use | Queue source and test files | Working deployed worker | Repeat cold restart on representative devices. |
| 18. Will conflicting edits vanish? | High for shared records | Conflict flag | Operator resolution path | Demonstrate the actual pending state and document manual intervention. |
| 19. Are tests really running? | High | Riven CI result | Sahay default-branch gate | Validate triggers and link a relevant green run. |
| 20. Can a release be reversed? | High for existing data | Riven deployment notes | Restore rehearsal | Document a staging rollback and data validation. |
| 21. Who responds after launch? | High for ongoing work | Email and retry code | Support scope | Agree a handoff date, defect window and exclusions if available. |
| 22. Can you handle traffic? | Conditional on volume | Worker architecture | Workload and measured limits | Benchmark an agreed workload before quoting capacity. |
| 23. Are these real customers? | High for traction claims | Honest demo labels | Adoption evidence | Keep demo labels. Share permissioned outcomes only when earned. |
| 24. How do I reach you? | Moderate | Email and profile links | Confirmed delivery, response expectation | Test the mailbox personally and state a realistic reply window only if sustainable. |
| 25. Why do titles differ? | Moderate | Employer and dates identifiable | Authoritative role wording | Use the documented title across PDF, web and public profile. |

## 8. Where this portfolio can compete

### Upwork after the proposal

Assume a buyer has 50 applicants and no platform reviews for Aman to consult. The site reinforces a proposal about conditional intake, duplicate writes or queued data. An unrelated landing-page pitch gets little help. A public test, editor capture and precise explanation of ownership can earn a technical interview. They leave schedule discipline and stakeholder communication open. The general profile link on the published version makes a skeptical buyer do the research.

**Suggested proposal opening for a matching brief**

> You mentioned duplicate leads when a request times out. In Riven I used an attempt ID so a retry could retrieve the original response. The integration test submits twice concurrently and checks for one delivery record. Does your duplicate appear in your database, in the destination sheet, or both?

Use a platform-native excerpt, an annotated demo image with synthetic data and one checkable acceptance result. Remove direct contact details from that sample and avoid attaching the phone/email résumé in a pre-contract pitch. [Upwork’s contact guidance](https://support.upwork.com/hc/en-us/articles/360051749534-How-to-keep-your-contact-information-safe-on-Upwork) generally restricts pre-contract contact sharing, describes exceptions and permits showing a website as a work example while directing communication to Upwork until the contract starts. Keep the discussion there. Verify public destinations before relying on them. This strategy improves inspectability without claiming a contract win.

### Subjective budget confidence

These are hypothetical purchasing scenarios in USD. Scope, risk and access matter more than price alone. No earnings, market rate or win forecast is implied.

| Brief size | What I would expect | Evidence sufficient? | Missing confidence and what would change it |
|---|---|---|---|
| $100–$500 | Reproduce a defect or fix one form condition | Yes for a bounded task | Agree a failing example and show the passing regression. |
| $500–$1,000 | One dashboard filter or integration step with handoff | Likely after a call | Show the mapping, permission boundary and failure example. |
| $1,000–$3,000 | A complete feature on staging with tests | Conditional shortlist | Supply a sample milestone, review checkpoint and setup notes. |
| $3,000–$5,000 | Several connected screens, migration and a controlled release | Interview, no full award yet | Demonstrate a paid first slice, staging rehearsal and scope decisions. |
| $5,000–$10,000 | Ownership across dependencies, acceptance and support | Insufficient for sole ownership | Earn a reference and share a real delivery history, recovery plan and support agreement. |
| $10,000+ | Sustained risk management and continuity | No unrestricted mandate | Multiple comparable deliveries, stakeholder references and verified operating responsibilities. A supervised module remains plausible. |

### Three hypothetical competitors

| Competitor | Technical evidence and relevance | Confidence and perceived risk | Communication and differentiation | Decision |
|---|---|---|---|---|
| A · Ten basic frontend projects | Aman shows a longer chain from interaction to durable state. A might have a closer visual example. | Aman reduces API uncertainty. Neither profile establishes reliable delivery. | Riven’s retry story explains a failure that a project count cannot. A’s client communication is unknown. | Aman for workflows. Compare actual UI examples for a design-only job. |
| B · Three strong deployments and detailed cases | Comparable engineering depth is plausible. B offers another inspectable release. | B has the advantage if all three public journeys work. Deployment count alone says little about handover. | Both can explain decisions. Sahay’s two status models distinguish Aman for field work. | B for general SaaS today. Interview Aman for unusually close domain fit. |
| C · Established freelancer with verified outcomes | C proves commercial projects. Technical relevance still needs checking. | C provides third-party delivery evidence, lowering buyer uncertainty. | Outcomes communicate value directly. Aman may explain a specific technical failure better if C lacks that example. | C for high-dependency ownership. Aman could win a specialist milestone with a better reproduction. |

## 9. Copy and persuasion notes

I reviewed the rendered text linked in section 2, including repeated résumé bullets. The current copy rarely uses empty superlatives. The recurring weakness is asking a buyer to translate mechanisms into a useful outcome. Keep the logo-versus-website example, the missing confirmation question, the distinction between saved and acknowledged, and the disclosure that SMS is simulated. The following excerpts identify the changes I would make. Suggested offers require Aman’s agreement.

| Current passage or action | Problem | Suggested replacement |
|---|---|---|
| Home · “I built Riven for forms that adapt to each answer and Sahay for clinics…” | Gives both projects equal ownership and maturity. | “I build forms and workflow tools. In Riven, answers change the next question. On Sahay, I worked on recording referrals when a phone loses its connection.” |
| Riven · “One answer can change the next question.” | Repeats the hero. | “I built the editor, submission API and delivery worker. A retry with the same attempt ID can retrieve the response already saved.” |
| “Visit Riven” | The immediate experience is a preview. | “Try the branching preview” with a direct tested route, or “Riven homepage” for the current destination. |
| Sahay · “A clinic can record a referral offline.” | Sounds operationally deployed. | “In the Sahay prototype, staff can save a referral on the device. Syncing it and accepting it are separate steps.” |
| “Visit Sahay” | Implies visitors can try protected screens. | “View the public overview” alongside “See the referral walkthrough.” |
| “Reviewed AI-generated code and multi-step coding agent solutions…” and “Compared model responses…” | Repetitive and less relevant than reproduction. | “I reproduced defects in isolated Linux environments, ran tests and documented where proposed fixes missed edge cases.” Preserve contractor attribution. |
| “Developed Express REST endpoints, integrated them with the frontend and debugged issues across both layers.” | Generic after the useful dashboard bullet. | “I connected the React frontend to Express endpoints and traced bugs across both.” |
| Skills · “PostgreSQL, Drizzle ORM, MongoDB” → “Submission service” | The destination substantiates only part of the list. | “PostgreSQL and Drizzle — see how Riven stores a response.” Keep MongoDB separate if supported elsewhere. |
| Skills · “Testing and tools” → “Sahay sync tests” | One link cannot demonstrate the entire toolchain. | “Sync tests in Sahay” and “Release checks in Riven.” |
| About · “I like following a small interaction all the way through a system.” | The next line proves it better. | Start with the existing “In Riven, the second click on Submit took me from the form to a database lock.” |
| Contact · “I’m open to development projects and fellowships. Send me the role or the problem you’re working on.” | Splits the audience at the decision point. | “What should happen, and where does it break today? Send me an example with dummy data and any deadline.” Keep role inquiries beside the résumé. |
| Riven · “After commit · pg-boss” | Assumes infrastructure knowledge. | “What happens if Google Sheets is unavailable?” Explain the stored delivery and worker underneath. |
| “Who can see a response?” | Good question, answer starts with framework plumbing. | Lead with “The service checks that the signed-in user owns the form before returning results.” |
| Sahay · “Mark the local record as synced.” | Hides the human consequence. | “The server has the record. The clinic may still need to act.” |
| “Flag the disagreement for review.” | Could suggest a finished resolution screen. | “The app flags a conflict. A side-by-side comparison is still planned.” |
| “Mark the write as failed.” | Unclear to staff. | “The server rejected this change. The phone marks it as failed.” |
| “Increase the delay between retries until the attempt limit.” | Suggests guaranteed resumption. | “Each network failure delays the next eligible attempt. The queue caps retries.” |
| “The web app runs on Vercel. The repository includes migrations, a staging workflow and tests…” | Conflates configured checks and observed results. | “The public site shows the staff entry point. The repository contains tests for duplicate requests, access rules and offline replay.” |
| PDF · “conflict reconciliation” and “configured CI” | Resolution and execution can be inferred too broadly. | “Flagged conflicting changes for review and wrote tests for queued sync.” Link a branch-specific run once verified. |
| Published site · “high-converting” and “Engineered for scale” | No conversion baseline or load evidence. | Retire both. Use “Riven checks which questions a respondent actually saw before validating required answers.” |

For freelance use, lead the web résumé with a short relevant project or link directly to that project in the proposal. The existing one-page download and readable web version help screening. Keep official titles, avoid repeating a long skills inventory and make the distinction between implemented tests and executed checks consistent across both versions.

## 10. Hiring scorecard

Subjective scores for the local portfolio and the project evidence it links to. The stale public portfolio is a separate distribution blocker. These scores should not be quoted as the assessment of that older website. Scale from the brief — 0–39 serious credibility problems, 40–59 weak, 60–69 promising with insufficient evidence, 70–79 competitive, 80–89 highly compelling, 90–94 exceptional, 95–100 outstanding and extensively proven.

| # | Category | /100 | Reason |
|---|---|---:|---|
| 1 | Immediate professional clarity | 80 | Name and full-stack role are explicit. The buyer niche is inferred. |
| 2 | First impression | 76 | Two named problems invite exploration. The offer is still unclear. |
| 3 | Personal brand | 76 | Aman and the repeated-click observation stick. The professional descriptor is interchangeable. |
| 4 | Professional positioning | 63 | Product work is visible, but fellowship and commission goals compete. |
| 5 | Technical credibility | 83 | Source references survive inspection and Riven has a relevant green run. |
| 6 | Engineering depth | 82 | Transaction boundaries and separate sync and business states support probing questions. |
| 7 | Product ownership | 74 | Riven spans creation to delivery. Individual operating history remains unclear. |
| 8 | Frontend capability | 80 | Interactive branching, editor state and actual phone navigation provide evidence. |
| 9 | Backend capability | 80 | Validation, transaction handling and queue records are convincing. Error paths merit review. |
| 10 | Full-stack capability | 82 | One user action can be followed across UI, server, storage and worker. |
| 11 | Architectural judgment | 77 | Good boundaries around delivery. Local queue atomicity and wake-up remain open. |
| 12 | Testing credibility | 75 | Riven concurrency check carries weight. Sahay’s active branch evidence is weaker. |
| 13 | Deployment credibility | 56 | Reachable products and a release guide, offset by worker failure and uncertain recovery. |
| 14 | Project relevance | 78 | Intake and handoffs map to business work. Neither shows a client engagement. |
| 15 | Case-study effectiveness | 79 | Failures are explained well. Preview access and outcome evidence are uneven. |
| 16 | Commercial relevance | 65 | Useful workflows, few concrete commissioning examples. |
| 17 | Service clarity | 44 | No explicit deliverable or scope boundary at the decision point. |
| 18 | Business problem understanding | 71 | Irrelevant questions and ambiguous dispatch status are real operational problems. |
| 19 | Communication clarity | 74 | Concrete scenarios survive technical detail. Some headings assume infrastructure knowledge. |
| 20 | Copywriting quality | 74 | Strong examples and honest limits, repetitive experience language and broad PDF phrasing. |
| 21 | Trustworthiness | 72 | Demo labels, inspectable source and caveats help. Ownership and release claims need qualification. |
| 22 | Reliability signals | 54 | Tests address software behavior. Client timeliness and support remain unknown. |
| 23 | Professional experience presentation | 69 | Dated, relevant contributions, limited sustained client responsibility shown. |
| 24 | Resume quality | 72 | One-page download and HTML access. Strongest product evidence follows evaluation work. |
| 25 | Differentiation | 77 | Retry intent and handoff semantics distinguish the work when discovered. |
| 26 | Client objection handling | 42 | Little about overlap, estimation, review cadence or handoff. |
| 27 | Contact accessibility | 80 | Prominent navigation, readable email and mobile target. No webmail copy action. |
| 28 | Upwork competitiveness | 61 | Strong matching sample, weak platform-ready proof and no review evidence assumed. |
| 29 | International client appeal | 50 | English cases and public code help. Remote coordination terms absent. |
| 30 | Overall hireability | 68 | I would fund a scoped trial after screening. Broad delegation remains premature. |

### Seven independent lenses

Each index is the arithmetic mean of the selected ratings, rounded once to one decimal. Each listed category has the stated weight, all others zero. Ratings overlap because the same evidence affects multiple decisions. Row 30 is a standalone holistic judgment made before aggregation, included once where listed. No index feeds another. The decimal documents the arithmetic only.

| Index | Category numbers | Weight each | /100 |
|---|---|---|---:|
| Overall Hireability | 5, 6, 7, 10, 11, 13, 16, 17, 21, 22, 26, 27, 30 | 1/13 | **67.6** |
| Freelance Readiness | 7, 13, 16, 17, 19, 22, 23, 26, 27, 30 | 1/10 | **62.6** |
| Technical Trust | 5, 6, 8, 9, 10, 11, 12, 13 | 1/8 | **76.9** |
| Commercial Credibility | 7, 13, 16, 18, 21, 22, 23, 26 | 1/8 | **62.9** |
| Portfolio Conversion Readiness | 1, 2, 4, 14, 15, 17, 20, 26, 27 | 1/9 | **68.4** |
| International Client Readiness | 13, 19, 21, 22, 23, 26, 27, 29 | 1/8 | **62.1** |
| Upwork Competitiveness | 4, 14, 15, 17, 21, 25, 26, 28 | 1/8 | **64.5** |

Overall balances capability, risk and access. Freelance emphasizes executing a brief. Technical weights implementation and checks. Commercial emphasizes accountable outcomes. Conversion follows the discovery-to-contact path. International emphasizes coordination and continuity. Upwork emphasizes rapid comparison and relevant proof. The gap between technical and commercial scores is the main finding. A stronger gallery cannot establish a delivery history.

## 11. What to do first

Ordered within each horizon. Time estimates assume access and existing artifacts. Identity risk refers to diluting the personal portfolio. Every release or product change requires separate authorization.

### Quick wins · 110 minutes of preparation

| Priority and action | Confidence impact | Effort | Evidence needed | Identity risk |
|---|---|---|---|---|
| 1. Stop circulating dead deep links. Verify the current destination list and prepare an anonymous release checklist. | Critical | 20 min | HTTP plus actual rendered content on phone | None |
| 2. Put the matching-attempt test result beside Riven and label both live destinations accurately. | High | 25 min | Existing test, run and public journey | Low |
| 3. Qualify Sahay as a prototype, tighten conflict wording and reconcile role titles where records allow. | High | 25 min | Queue behavior, PDF and appointment record | None |
| 4. Add one buyer-specific email prompt and truthful availability if known. | High | 15 min | Actual calendar and capacity | Low |
| 5. Draft one contact-free Upwork sample around the duplicate submission example. | Medium | 25 min | Synthetic screenshot and assertion | None |

### High impact · one to two focused days

| Order | Action and completion criterion | Effort | Impact / identity risk |
|---|---|---|---|
| 1 | With permission, align the public release. Verify both cases, résumé file, project destinations and contact from a fresh browser. Document the revision. | 1–2 h if release is straightforward | Critical / none |
| 2 | Publish a Riven delivery example with a clearly labeled self-directed brief, acceptance condition, linked change, synthetic demo, passing test, failure limit and handover notes. A buyer should be able to verify it in two minutes. | 4–5 h | High / low |
| 3 | Investigate Sahay worker output and branch triggers separately with project authorization. Record fresh offline reload and sync only after successful validation. Keep claims narrow if investigation takes longer. | 3–5 h initial investigation | High for offline work / none |
| 4 | Add three compact offers, copy-email fallback and a sample milestone update. Test whether a buyer can describe the deliverable and next step without opening GitHub. | 2–3 h | High / medium if expanded into a services catalogue |

### Long-term credibility that must be earned

1. **First real delivery cycle, highest value, low identity risk.** Agree scope and acceptance with a paying client. Keep a dated decision log, reviewed change and signed-off handover. Request permission to describe the actual result, including changes to plan.
2. **Next maintenance engagement, high value, low risk.** Show an inherited issue, diagnosis, test and regression-free acceptance if observed. Seek a reference specifically about communication and follow-through.
3. **Across releases, high value for larger work, low risk.** Rehearse rollback and restore in staging. Record real incidents, recovery actions and known gaps without exposing customer details. Only advertise support actually provided.
4. **After repeated use, medium to high value, low risk.** With consent, measure a relevant before-and-after task such as manual re-entry. Document the observation period and confounders. Avoid turning demo counts into customer outcomes.

## 12. Final decision

**Interview, yes. Hire, conditionally.** I would buy a paid first milestone for branching intake, a records dashboard, a named API integration or a reproducible application defect. I would consider an offline feasibility study under controlled conditions. I would hesitate to assign a clinical production rollout, identity platform, irreversible migration or entire business-critical rebuild without experienced review and recovery evidence.

The projects justify full-stack positioning and show independent engineering judgment. They do not settle sole authorship or prove an ability to run a client engagement. The strongest selling point is being able to explain what happens to a user’s work when confirmation fails. The biggest credibility weakness is the absence of a checkable history of delivering agreed work to another party.

**Single highest-impact action today** — ensure a prospect actually reaches the reviewed work. After that, show one complete delivery example, from acceptance criterion to handover. Keep the mountain hero. Spend the next credibility investment on proof a buyer can inspect.

**Apply selectively now** with a verified, relevant sample inside the proposal. Hold back the broken public case links. I would shortlist Aman for the right problem and ask him to walk through the test, show where his responsibility ended and propose a first milestone. A clear answer to those three requests could turn this interview into a paid engagement.
