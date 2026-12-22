# Three independent engineering samples

Each description stands alone. All images show local demo data. The examples describe project work, with no paid client engagement implied.

## SaaS development · A visual builder for branching intake forms

A designer taking both logo and website inquiries needs different questions for each service. I built Riven’s drag-and-drop editor and flow canvas. I connected form submission to a typed API that walks the selected route before enforcing required answers. The dashboard lets creators review submissions.

**Result.** Choosing Website in the public preview leads to a question about the site’s purpose. The editor and dashboard below show the actual application using demo records. The preview alone doesn’t publish a form.

**Tools** · Next.js, React, TypeScript, Express, tRPC, PostgreSQL.

![Riven project inquiry editor](riven-builder.png)
![Riven form and response dashboard](riven-dashboard.png)

## Backend integration · Handling simultaneous form retries

A request can succeed even when the browser misses the confirmation. I used an attempt identifier and a PostgreSQL lock in Riven to identify a matching retry. The transaction saves the response and a delivery record together. A background worker handles Google Sheets delivery.

**Result.** A passing integration test with one active destination submits the same input twice concurrently. Both calls return the same response ID and the database contains one associated delivery record. This check covers matching attempts. It does not guarantee a single write at the external provider.

**Tools** · TypeScript, PostgreSQL, Drizzle, pg-boss, Vitest.

![Riven submission view for context. The delivery count is verified in the test, not this screen.](riven-dashboard.png)

## Offline workflow prototype · Separating sync from acknowledgment

In Sahay, field staff may need to record a referral before they have a connection. I worked on local persistence and queued synchronization, keeping server confirmation separate from the receiving team’s actions. A mutation ID links a local handoff to its queued write.

**Result.** The synthetic walkthrough shows a referral dispatched and still waiting. Rules for 12 workflow states determine what can happen next. Conflicts are flagged for review. SMS is simulated and cold offline restart on the public build remains unverified.

**Tools** · Next.js, IndexedDB, Dexie, Express, PostgreSQL, Drizzle.

![Referral review before dispatch](sahay-review.png)
![Dispatched referral awaiting action](sahay-dashboard.png)
