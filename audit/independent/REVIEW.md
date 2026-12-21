# Aman Kumar · Independent portfolio review

**Professional but conventional · 70.51/100 weighted UI/UX · 44/100 AI Aesthetic Index**

## Executive judgment

The opening is memorable. The middle could belong to almost anyone. The strongest evidence that a specific engineer made this work is a question buried in About — what should a database remember when someone presses Submit twice? The portfolio makes a visitor scroll past the product, an internship and an entire skills inventory before hearing that voice.

**Does it look AI-generated?** In parts. The giveaway is the editorial regularity. Three very different systems get the same four-box illustration. A job, a skills index and a personal introduction get almost the same page geometry. The site repeats the appearance of explanation where it could actually explain something. There is little visual spam. The work looks assembled more often than it looks excessive.

**The name-swap test.** Another developer could reuse the navigation, type treatments, ruled rows, contact ending and most page structures unchanged. Swapping names alone would fail in the actual prose about duplicate writes, clinical acknowledgment and one refresh slot. The content is more individual than its presentation. The identity is memorable for one scene, then fades.

**Professional standard.** The frontend is competent. An independent editorial designer would choose where to slow down, what to compare and what deserves an entire screen. Here a screenshot often gets a screen by default while the engineering decision gets one paragraph. The site undersells implementation judgment and overstates the value of generic section labels. It is underdesigned in narrative hierarchy and overformatted in its repeated headings.

## Evidence and scope

Fresh local Chrome 159 captures from the running production build on port 3114. Each link opens a full-page capture. The final column compares the three at thumbnail scale. All website prose, labels and the one-page PDF were reviewed. Product UI embedded in screenshots was treated as visual evidence. The review did not audit the underlying apps' own microcopy.

| Route | Desktop 1440 × 900 | Tablet 768 × 1024 | Phone 390 × 844 | Compare |
|---|---|---|---|---|
| Home | [D](home1440.webp) | [T](home768.webp) | [M](home390.webp) | [All](home.jpg) |
| Riven | [D](riven1440.webp) | [T](riven768.webp) | [M](riven390.webp) | [All](riven.jpg) |
| Sahay | [D](sahay1440.webp) | [T](sahay768.webp) | [M](sahay390.webp) | [All](sahay.jpg) |
| Authentication | [D](authentication1440.webp) | [T](authentication768.webp) | [M](authentication390.webp) | [All](authentication.jpg) |
| Résumé | [D](resume1440.webp) | [T](resume768.webp) | [M](resume390.webp) | [All](resume.jpg) |

The browser reported no horizontal overflow or axe violations across 15 combinations. Tab reached Skip to work with a visible 3px outline. Enter reached the work section at all three widths. The Sahay disclosure exposed 12 rows by keyboard at each width. An additional touch-emulated phone run tested Explore work, image activation, section links, Top, Riven and its return link. The PDF returned 200 and was rendered separately. [Interaction notes](actions.txt) · [Viewport checks](inspection.txt) · [PDF capture](resume-pdf.png).

Limitations include no physical devices, Safari, assistive-technology session, human usability panel, production traffic, fresh Lighthouse run or comprehensive external-link retest. Contrast over the photo was assessed visually. Automated checks cannot certify every background pixel or reading order. The persona forecasts below are judgments. I spot-checked Riven and Sahay code read-only. Authentication was compared with the previous repository audit and visible claims, without independently rerunning that backend. No source edits or deployment.

## Annotated review

Orange markers are review annotations. All pixel measurements refer to original browser coordinates. **P0** blocks a core task. **P1** substantially affects evaluation. **P2** impairs clarity or finish. **P3** is optional.

### A · Hero and navigation

![Desktop hero with navigation, role and CTA marked](A.jpg)

1. **P2 · Navigation.** The translucent capsule earns its contrast against the sky. Its centered floating style looks familiar, but removing it would solve little. GitHub sits beside three local jumps with no cue that it leaves the site, while Contact gets an outward arrow for a local jump. The same arrow appears on the internal résumé. Reserve the outward arrow for external destinations. Keep the two-row phone layout and test the compact Work target with touch users.
2. **P2 · Role.** The chunky, tightly set name anchors the dark foreground. The small bracketed mint role sits on a mottled band and borrows the visual shorthand of a developer template. Drop the brackets, give the role a slightly firmer contrast background locally and check the brightest crop. Preserve the wordmark and asterisk. The small brand in the top corner already supplies the surname.
3. **P2 · Proposition.** The right-hand copy repeats the job label. Name the projects and their constraints instead. Explore work deserves its stronger fill. The hover state shown here is clear. The measured 550ms entrance settles without an extended reveal and disappears under reduced motion. No extra animation is warranted.

[Tablet](home768.webp) retains the workstation and stacks the message coherently. [Phone](home390.webp) cuts away the person, leaving the cabin and part of the desk. **P3** test a small rightward crop adjustment only if the cabin remains the focal point. The original background, scenic pause, dark lower contrast, oversized Aman and green mark are protected. The transition into Work is the issue.

### B–C · The highest-cost interaction

| After Explore work | After tapping the builder |
|---|---|
| ![The phone landing view has no visible case action](B.jpg) | ![The phone opens a raw desktop image](C.jpg) |

4. **P1 · Work anchor and Riven.** At 390px the anchor lands at page y844. The Riven figure starts at 973 and the first case link at 2052. The visitor moves another 1,208px from the landing point to reach it. Desktop repeats the problem with 1,308px between y900 and y2208. Tablet needs 817px. The editor is real, but its own Add Field and Reorder controls look like the only actions available. This is a gallery convention applied to a hiring decision. Lead with Riven, a one-line engineering claim and a case link before the image. Require that title and case link be visible together immediately after the jump on all three screens.
5. **P1 · Screenshot links.** Tapping the phone editor navigates to a standalone desktop WebP. The editor becomes less legible, the portfolio disappears and the visitor needs browser Back. The accessible label announces the desktop image, but sighted users have no corresponding cue. Remove the implicit raw-file destination. Make the homepage image lead to the case, with a separately labeled full-size view inside the case that preserves the current device variant and offers a clear return.

**P2 · Riven framing.** The warm mat helps distinguish a pale workspace from the black page. The matte, inner radius, shadow, provenance caption, uppercase category and title all introduce the same object. Keep the truthful demo label. Cut the redundant category where the title already describes the software. An actual working interface is the best imagery here.

### D · Tablet project hierarchy

![Tablet crop showing miniature Sahay screenshot, wrapped GitHub link and authentication label](D.jpg)

6. **P1 · Sahay.** A 338px-wide figure displays an entire desktop clinical workspace. Its status text becomes texture. The [phone version](home390.webp) is legible but the figure is 963px tall, longer than the viewport. At tablet size use the narrower interface or a readable detail of the review panel. On phones put the purpose and link above this tall asset. Retain access to the full capture.
7. **P2 · Actions.** GitHub drops alone underneath the Sahay controls at 768px. It looks like a forgotten footnote. Reserve a second line for both secondary links or stack the project earlier. Check 760–820px specifically.
8. **P2 · Authentication.** “Backend study” above a two-line title and another white pill suggests the third instance of a predefined card. Lower prominence is appropriate. Remove this label and let the logout question serve as the entry point. Keep the repository visible. No computer-themed illustration is needed.

### E · Experience, expertise, About and contact

![Repeated left labels, empty column and skills rows](E.jpg)

9. **P2 · Experience.** “Experience” receives a whole column opposite one employer. Its scale rivals the employer while the actual title reads as a small supporting line. Set the internship role and company first, with the dates adjacent and two short contributions below. Preserve the explicit intern level.
10. **P1 · Expertise.** The empty space beneath the left heading lasts roughly half a desktop screen. It buys no comparison because all six categories sit on the right. The phone version occupies 912px. Reduce this to three groups tied to specific work. Use the freed space for the double-submit example or let About follow sooner.
11. **P2 · Evidence labels.** “RIVEN’S VISUAL EDITOR” and “SAHAY’S SYNC TESTS” resemble indexed references yet provide no navigation. The same miniature uppercase treatment is used for dates, categories and availability. Link to an exact implementation or test where supportable. Otherwise remove these captions. Keep the date.

[About and footer](home1440.webp) · **P1.** The About lead repeats identity and role after four screens. Its second paragraph is the first convincing personal statement. Open with the double-click question, link to Riven’s answer, then give the degree and dates. **P2.** “Selected work,” “Technical expertise,” “About me,” “Get in touch” and “System design” lean on the same italic ending. Reserve this contrast for one or two major turns. **P2.** The huge contact heading and uppercase availability repeat the promotional pattern. Let the email and invitation dominate. Keep the minimal footer and Top link. Add LinkedIn beside contact if the visitor should see it before scrolling to the footer.

### F–G · Three systems, one diagram

![Authentication flow and start of the repeated article rows](F.jpg)

12. **P1 · Authentication.** The ordered arrows imply that comparing the refresh digest follows immediately after issuing credentials. That happens on a later request. Logout, the opening question, appears in a caption. The decisive limitation waits until Reliability at y1728. Replace the row with a three-event comparison of login, refresh and logout showing the stored digest and whether an existing access token still works. State the answer immediately below the question.
13. **P1 · Article body.** The same heading, paragraph, mint source link and divider repeat five times in the two longer studies and three times here. “Reliability” and “What I’d change” then close each article. Equal visual weight makes the trade-off hard to find. Give each page one featured decision and label its source by the code being opened. Leave routine setup in compact supporting prose.

![Sahay's one-way diagram, useful disclosure and dashboard](G.jpg)

14. **P1 · Sahay.** Dexie → batch → Express → PostgreSQL is a reasonable outbound path. The diagram omits the trip back. Local sync code treats duplicates as synced, isolates conflicts and backs off on retryable failures. Those outcomes are more informative than a list of layers. Add one labeled return path and a small result table. Distinguish local synchronization from destination acknowledgment.
15. **Keep · Sahay interaction.** The [expanded state table](states.png) is the most purposeful interaction on the site. It makes refusal, redirection and closure inspectable and works by keyboard. **P2** include one example beside the disclosure, such as acknowledged → redirected → sent, so the reason to open it is obvious.
16. **P2 · Sahay dashboard.** The second image shows a dispatched referral, not the queue or conflict described above. Caption the actual evidence explicitly. If a safe capture becomes available, pair an offline record with its post-sync equivalent. Never imply real clinical deployment or SMS delivery.

[Riven desktop](riven1440.webp) · [Riven phone](riven390.webp) · **P1.** Riven deserves its large homepage spread. Its case begins with the same builder, then another four-box chain and a dashboard. “Handle a second click” starts at y3805 on mobile, over four viewport heights down. Bring the retry scenario forward. The code checks an optional attempt ID, serializes matching writes and inserts delivery records within the response transaction. The current arrow to pg-boss compresses the commit boundary and worker scheduling into a generic handoff. Show two requests with the same attempt ID converging on one response, then separate the delivery record from later worker processing. Include the condition that the client must send the ID. Avoid suggesting exactly-once external delivery.

Read-only checks used [Riven submission service](https://github.com/amnk11/riven/blob/main/packages/services/form-submission/index.ts), [worker queue](https://github.com/amnk11/riven/blob/main/packages/services/integrations/pgboss.ts), [Sahay sync engine](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.ts) and [handoff service](https://github.com/amnk11/orion/blob/master/apps/api/src/modules/handoffs/handoffs.service.ts). The diagrams make service boundaries easy to skim. Their problem is treating an asynchronous delivery, a reconciliation loop and two credential events as identical sequences.

### H · Résumé

![PDF project paragraphs and unused lower page](H.jpg)

17. **P1 · Web and PDF.** The project text abruptly switches from instructions to service internals. On [mobile](resume390.webp), Projects spans roughly 900px before Skills. Reuse of case-study paragraphs feels automatic. Give each project a contribution followed by one technical decision. Keep the links and dates.
18. **P2 · PDF.** The bottom quarter is largely empty while the project paragraphs and skills run together. Use the available height for clearer bullet separation, a slightly larger body and grouped skills. Keep one page. Do not fill space with invented outcomes.

## Copy review

The writing generally avoids the cliché list in the brief. No recurring em-dash habit, decorative scale claim or unearned business metric surfaced. The weaker passages sound generated through repetition, detached audit language and generic verbs. Below are the passages worth changing. Unlisted factual labels, education, dates and substantive explanations can stay. Priorities follow the corresponding findings above.

| Location and excerpt | Problem | Suggested wording |
|---|---|---|
| Hero · “I build full-stack web apps, including…” | Restates the role | “I built Riven for forms that change with each answer, and Sahay for clinics that need to record referrals offline.” |
| Work and résumé · “Build a form by dragging questions into place.” | A product tutorial in a personal portfolio | “I built Riven’s drag-and-drop editor, branching logic and submission API.” |
| Work · “I built the editor, the submission API and the background worker…” | A second inventory after the revised lead | “When a response is saved, Riven records which integrations still need a delivery.” |
| Work · “Once it syncs … track what happens next.” | Avoids the actual decisions | “After sync, the receiving team can acknowledge, accept or redirect the referral.” |
| Work · “A 12-state workflow tracks each handoff…” | Number lacks a reason | “The workflow allows a redirected referral to be sent again and prevents changes after closure.” |
| Work · “An Express and MongoDB study of what happens…” | Abstract label | “I used Express and MongoDB to test what logout can revoke.” |
| Experience · “I also developed REST endpoints … and connected them to the dashboards.” | Redundant phrasing | “I built campaign filters, sales charts and customer analytics for the Brand and Retail dashboards. I connected the React views to REST endpoints I wrote in Express.” |
| Skills · “API design, database design, testing, debugging” | Broad self-rating by implication | “Sahay’s sync tests cover duplicate requests and retry behavior.” Link the tests. |
| About · “I’m Aman Kumar, an electrical engineering student in India who builds software.” | Repeats the hero and education | “What should happen if someone presses Submit twice? In Riven, I wanted a retry to return the response already saved.” Keep the education line. |
| Contact · “OPEN TO PROJECTS AND FELLOWSHIPS / Get in touch” | Two generic introductions | “I’m open to development projects and fellowships. Email me the role or the problem you’re working on.” |
| Riven · “A designer asks for a project brief.” | Staged setup | “A client who only wants a logo shouldn’t have to answer questions about a website. That rule has to hold when the server checks the form, too.” |
| Riven · “The conversational renderer follows the respondent’s choices.” | Implementation jargon before user behavior | “In conversational mode, each answer determines which question appears next.” |
| Riven · “Separate public and private reads” | The body also discusses writes | “Who can submit, and who can read responses?” |
| Riven · “This closes the gap where a response could be saved…” | Abstract consequence | “If the worker stops, the database still records which deliveries are pending.” |
| Riven · “The repository tracks SQL migrations alongside the schema.” | Repository tour | “The API and worker share one PostgreSQL schema. Drizzle migrations track its changes.” |
| Sahay · “I worked on the path from a locally saved handoff to a shared record…” | Vague contribution | “I separated two questions in Sahay. Has the server saved this referral? Has the receiving clinic acknowledged it?” |
| Sahay · “Reconnect without guessing” / “Define 12 legal states” | Stock directive and ambiguous use of legal | “How the queue handles retries” / “Which handoffs can move forward?” |
| Sahay · “an outbox entry is evidence of intent only” and “This is a software project with simulated messaging.” | Twice explains the same caveat | “The worker simulates SMS delivery. An outbox entry means a message was queued.” Say this once. |
| Authentication · “I built a small API to explore a concrete question.” | Delays the question | “What survives logout? An existing access token can work until it expires. Clearing the refresh digest stops renewal.” |
| Authentication · “I found no automated security suite in this revision.” | Sounds like a reviewer writing about someone else | “Automated security tests are still missing. I’d start with logout, expiry and concurrent renewal.” |
| All studies · “View implementation” | Thirteen indistinguishable visible links | Use destination-specific labels such as “Read the answer validator,” “Inspect the sync queue” and “See the refresh service.” |
| Résumé · three copied project paragraphs | Different reading task from the case pages | **Riven** — “Built a visual editor and server validation that skips irrelevant questions.” **Sahay** — “Worked on offline referral capture and retry handling with Dexie and Express.” **Authentication** — “Built login and token renewal with a single refresh digest per account.” |
| Résumé · comma-separated Skills | Scanning cost | Group as “Frontend”, “APIs”, “Storage” and “Tools”. Keep the mechanisms in project bullets. |

## AI Aesthetic Index

**44/100**, equal mean of the six perception judgments below. Higher means more template-like. This cannot establish how the site was made.

| Dimension | Index | Evidence |
|---|---:|---|
| Layout patterns | 61 | Long run of ruled left-title/right-copy sections. Riven’s scale breaks that pattern early. |
| Visual styling | 42 | Capsule navigation, selective italics and mint mono labels are familiar. Gradients largely serve contrast. |
| Copywriting | 33 | Generic openings and repeated labels, offset by specific implementation constraints. |
| Imagery | 18 | Real demo screens and an identifiable mountain composition. The fantasy setting is stylized but coherent. |
| Component repetition | 75 | Three identical four-step diagrams, thirteen source prompts, identical article endings. |
| Lack of personal identity | 35 | Strong name treatment, degree and retry question. Little individual perspective surfaces before About. |

**Patterns checked and cleared.** No meaningful bento overload, fake terminal, stock laptop illustration, wall of technology badges, ornamental counters, excessive glow, scroll hijacking or repeated centered hero blocks. Dashboard counts are visibly attributed to local demo data. The pill treatment gives primary actions a recognizable shape. The isolated glass navigation improves legibility. Removing those just to appear less AI-like would miss the actual issue.

## Weighted design scorecard

Benchmark follows the brief. 70–79 is professional, 80–89 exceptional. Scores reflect the current rendered experience. Weights favor engineering evidence and the ability to reach it. Each weighted point equals score × weight / 100.

| Category | Score /100 | Weight % | Evidence |
|---|---:|---:|---|
| First impression | 81 | 4 | Scene and role register quickly. The strongest product remains unnamed in the opening. |
| Visual identity | 80 | 3 | The cabin and asterisk are recognizable. The identity thins out in articles. |
| Originality | 65 | 4 | Familiar dark editorial portfolio structure after the first screen. |
| Human design authenticity | 72 | 4 | Concrete engineering questions survive a repetitive content template. |
| Art direction | 73 | 3 | Carefully framed opening, weaker editorial choices for product details. |
| Typography | 75 | 4 | Strong display scale. Too many identical italic turns and tiny captions. |
| Color palette | 78 | 2 | Restrained mint and neutral black hold together. Pale software shots dominate the eye. |
| Layout and composition | 68 | 5 | Riven is unmistakably primary. Tablet Sahay is poorly proportioned. |
| Visual hierarchy | 62 | 5 | Work jumps to an image before visitors can choose a project path. |
| Spacing and rhythm | 60 | 4 | Useful sky in the hero, largely empty skills column and monotonous case rows. |
| Project presentation | 72 | 7 | Genuine screens and direct links. Repeated imagery and poor enlargement blunt the proof. |
| Technical credibility | 82 | 6 | Conditional retry guarantees, source references, simulated SMS and token limitation are unusually specific. |
| Content quality | 76 | 4 | Relevant internship and practical details. Ownership and decision criteria could surface earlier. |
| Copywriting authenticity | 71 | 4 | Double-submit question feels personal. Several passages sound like a repository audit. |
| Navigation and discoverability | 65 | 5 | Anchors and return links work. Project actions often sit beyond the landing viewport. |
| Interaction design | 59 | 4 | Sahay’s disclosure is valuable. The main image tap actively worsens the reading experience. |
| Animation quality | 75 | 2 | Brief, interruptible navigation and reduced motion. Limited scope, appropriate here. |
| Mobile responsiveness | 64 | 6 | Device-specific captures and no overflow. Tall media blocks and desktop image destinations impair mobile use. |
| Accessibility | 78 | 5 | Visible keyboard focus, semantic disclosure and clean axe runs. Unverified AT experience and tiny embedded detail. |
| Design system consistency | 80 | 2 | Reliable links, spacing, colors and typography across five pages. |
| Attention to detail | 66 | 3 | Inconsistent directional cues, lone tablet link and thin PDF hierarchy. |
| Memorability | 73 | 3 | The mountain and one engineering question remain. Project structures blur together. |
| Recruiter experience | 67 | 5 | Résumé and contact easy to reach. Dense résumé and delayed evidence slow shortlisting. |
| Freelance client appeal | 60 | 3 | A real product and clear email. Limited explanation of delivery responsibility and scope. |
| Overall craftsmanship | 71 | 3 | Solid implementation with unresolved editorial and interaction decisions. |

**Weighted sum 7,051 ÷ 100 = 70.51.** No score above 90 is supported. Strong engineering specificity cannot compensate for an interaction that sends visitors away from the evidence.

## Hiring and client simulations

| Visitor | Initial read and hook | Doubt and missing information | Likely contact decision and lever |
|---|---|---|---|
| Technical recruiter, 15 seconds | Full-stack developer, visually confident. Résumé action is easy to find. | The work jump gives no immediate case link. Internship and 2028 graduation require another route or scroll. | **Maybe** for an internship. Show role, degree dates and strongest project contribution together near the top of the résumé. |
| Senior engineer, 2 minutes | The advisory lock and recovery records merit a source check. | How does a caller reuse the attempt ID? Where is the concurrent test? Repeated implementation links obscure the destination. | **Likely yes** for a technical screen. Link the actual test beside the retry explanation. |
| Engineering manager | Real system boundaries and honest limitations suggest good instincts. | A four-box chain conceals failure modes and individual ownership. No explicit distinction between implemented design and observed production behavior in the diagram. | **Conditional yes** for an early-career role. Show one write failure, recovery and the part Aman implemented. |
| Startup founder | A working editor, API and delivery worker suggest product breadth. | Hard to tell what can be tried without an account and who handled operations. | **Maybe.** Label the public demo surface precisely and state verified deployment responsibilities. |
| Freelance client | Polished first impression and an easy email route. | The site quickly assumes database fluency. Scope, handover and examples of client-facing outcomes are missing. | **Unlikely on first visit** without a referral. Explain one documented deliverable in plain language and invite a short brief. Use real evidence only. |

## Five biggest weaknesses and prioritized roadmap

**P0 · None observed.** The tested paths were reachable. The screenshot dead end is reversible using browser Back.

**P1 · In order of impact**

1. **Project discovery.** Put a project name, concrete contribution and case entry before each tall image. Pass when the Work jump shows Riven and its case action together at all three widths.
2. **Image behavior.** Remove the whole-image raw desktop file jump. Pass when a phone tap opens the expected case or a clearly labeled device-appropriate enlargement with a return action.
3. **Interchangeable case studies.** Replace the common four-box row with the retry timeline, sync return path and credential comparison described above. Pass when a reader can answer each opening question from the first explanatory figure.
4. **Buried personal evidence.** Elevate the double-submit question and cut the six-category inventory. Pass when each remaining skill reference points to a verifiable example and About adds information beyond the hero.
5. **Résumé duplication.** Remove case-page paragraphs from both résumé formats. Pass when role, dates, education and three contributions can be located in a 15-second scan. Test that with a real recruiter.

**P2 · Next pass.** Fix tablet wrapping and image scale, unify arrow meanings, reduce uppercase and italic repetition, label source destinations, improve demo captions and tighten the invitation. Recheck phone, 768px and desktop alongside keyboard and screen-reader testing.

**P3 · Optional.** Compare one alternative phone crop with the current scene. Keep the original if the cabin loses its focal position. No new visual effect is justified.

**Preserve at all costs** the mountain, wordmark, asterisk, authentic software captures, explicit demo disclosure, direct source access, Sahay’s table and frank limits of each system. **Remove completely** the unlabeled raw-image navigation, duplicated résumé prose, functionless category repeats and the one-size-fits-all diagram. The obstacle to exceptional work is editorial judgment. A reader should remember what Aman decided when a request was repeated, a connection failed or a user signed out as clearly as they remember the cabin.
