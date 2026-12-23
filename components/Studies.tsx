import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, source } from "@/config/portfolio";
import Product from "./Product";
import Transitions from "./Transitions";
function reference(slug: string) {
  return function Reference({
    path,
    children,
  }: {
    path: string;
    children: string;
  }) {
    return (
      <a href={source(projects[slug], path)}>
        {children}
        <ArrowUpRight />
      </a>
    );
  };
}
const Form = reference("riven"),
  Care = reference("sahay");
function Flow({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <section className="flow">
      <h2>{title}</h2>
      <ol>
        {steps.map(([name, description], i) => (
          <li key={name}>
            <strong>{name}</strong>
            <p>{description}</p>
            {i < steps.length - 1 && <ArrowRight aria-hidden />}
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Riven() {
  return (
    <>
      <Product slug="riven" annotated />
      <section className="walkthrough"><h2>Build the form, choose the path.</h2><p>Creators assemble fields, configure settings, and use the flow editor to direct respondents to relevant questions. The screenshot shows the actual editor with a local demo project inquiry.</p><div className="annotation-list"><div><strong><span className="annotation-key">A</span> Field library</strong><p>Reusable inputs for different answer types.</p></div><div><strong><span className="annotation-key">B</span> Form canvas</strong><p>Compose, reorder and configure questions.</p></div><div><strong><span className="annotation-key">C</span> Form settings</strong><p>Choose presentation mode and templates.</p></div></div></section>
      <Flow
        title="From answer to spreadsheet"
        steps={[
          ["Next.js", "The respondent follows a path through the form."],
          ["Express + tRPC", "The API checks the answers against that path."],
          [
            "PostgreSQL",
            "Drizzle stores the response and delivery record together.",
          ],
          [
            "pg-boss worker",
            "A separate process sends queued data to Google Sheets.",
          ],
        ]}
      />
      <section className="columns">
        <div>
          <h2>Visual editing</h2>
          <p>
            I built a drag-and-drop editor and a flow canvas. A designer can
            reorder fields, connect questions and see whether edits are still
            saving or have failed. In conversational mode, each answer
            determines which question appears next.
          </p>
          <Form path="apps/web/app/dashboard/forms/[id]/page.tsx">
            Open the editor code
          </Form>
        </div>
        <div>
          <h2>Server validation</h2>
          <p>
            The submission service loads fields in order, removes hidden
            questions and follows forward jumps in conversational mode. Only
            then can it tell which required answers are missing.
          </p>
          <Form path="packages/services/form-submission/validate-answers.ts">
            Read the answer validator
          </Form>
        </div>
      </section>
      <section id="retry">
        <p className="kind">Recorded integration test</p><h2>One response, two requests</h2>
        <div className="test-result"><div><strong>2</strong><span>Concurrent requests</span></div><ArrowRight aria-hidden /><div><strong>1</strong><span>Response ID</span></div><div><strong>1</strong><span>Delivery record</span></div></div>
        <p>
          I built the submission API to recognize a retry after a lost
          confirmation. With one active Sheets integration, two concurrent calls
          using the same form and attempt ID returned one response ID and
          created one delivery record.
        </p>
        <p>
          This checks the database transaction. A new attempt ID starts a new
          submission, and the test doesn’t establish exactly-once delivery to
          Google Sheets.
        </p>
        <details>
          <summary>Transaction and retry sequence</summary>
          <ol className="timeline">
            <li>
              <strong>First request</strong>
              <p>
                The typed tRPC endpoint on Express receives answers and an
                attempt ID. The service checks that the form is published and
                locks the form and attempt pair in PostgreSQL.
              </p>
            </li>
            <li>
              <strong>Database commit</strong>
              <p>
                Drizzle saves the response and a delivery record for each active
                integration in one transaction. The same transaction checks
                uploaded files against their form and field before claiming
                them.
              </p>
            </li>
            <li>
              <strong>Retry with the same ID</strong>
              <p>
                The second request waits for the lock if necessary, finds the
                existing response and returns its ID. This protection depends on
                the client reusing the attempt ID.
              </p>
            </li>
          </ol>
        </details>
        <details>
          <summary>Inspect the two assertions</summary>
          <p>
            Excerpt from the integration test at revision 3f568c3. This page
            displays the recorded check and makes no calls to Riven.
          </p>
          <pre>
            <code>{`const [a,b]=await Promise.all([service.submitForm(input),service.submitForm(input)]);
expect(a.id).toBe(b.id);
submissionId=a.id;
expect(await db.select().from(integrationDeliveriesTable).where(eq(integrationDeliveriesTable.formSubmissionId,a.id))).toHaveLength(1);`}</code>
          </pre>
        </details>
        <div className="sources">
          <a
            href={
              projects.riven.repo +
              "/blob/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661/packages/services/qa/release.integration.ts#L142-L151"
            }
          >
            Concurrent submission test <ArrowUpRight />
          </a>
          <a href="https://github.com/amnk11/riven/actions/runs/50648274831/job/156283748524">
            Passing CI run <ArrowUpRight />
          </a>
          <Form path="packages/services/form-submission/index.ts">
            Inspect the transaction
          </Form>
        </div>
        <h3>Background delivery</h3>
        <p>
          I built a worker that retries temporary failures independently of the
          form. A creator can still review the saved response while delivery is
          pending.
        </p>
        <div className="sources">
          <Form path="packages/services/integrations/engine.ts">
            Delivery logic
          </Form>
          <Form path="packages/services/integrations/pgboss.ts">
            Worker scheduling
          </Form>
          <Form path="DEPLOYMENT.md">Release guide</Form>
        </div>
      </section>
      <Product slug="riven" dashboard />
      <section className="prose">
        <h2>Access, testing and next steps</h2>
        <p>
          The service checks that the signed-in user owns the form before
          returning results. Express uses the Better Auth session to identify
          the user behind each tRPC request.
        </p>
        <Form path="packages/trpc/server/context.ts">Session context</Form>
        <p>
          The deployment guide separates the web app, API and persistent worker.
          Drizzle migrations track changes to the PostgreSQL schema shared by
          the backend processes. Integration tests cover private forms, skipped
          questions and concurrent writes.
        </p>
        <p>
          The recorded tests demonstrate particular database and validation scenarios, not a guarantee of all production behavior.
        </p>
        <h3>Current limitations and next steps</h3>
        <p>
          Exactly-once delivery to Google Sheets is not established. I’d give creators a delivery history for each response and let them retry just the destination that failed.
        </p>
      </section>
    </>
  );
}
export function Sahay() {
  return (
    <>
      <Product slug="sahay" annotated />
      <section className="walkthrough"><h2>Make the handoff explicit.</h2><p>The referral review screen lets origin staff verify details before dispatch. A locally saved draft is not a referral acknowledged by another facility. Sahay is a team prototype, not a clinically validated deployment.</p><div className="annotation-list"><div><strong><span className="annotation-key">A</span> Review</strong><p>Protocol, urgency and referral destination.</p></div><div><strong><span className="annotation-key">B</span> Dispatch</strong><p>Create the handoff for downstream processing.</p></div><div><strong><span className="annotation-key">C</span> My Referrals</strong><p>Return to the referral list to track the handoff.</p></div></div></section>
      <Flow
        title="The referral journey"
        steps={[
          ["Saved locally", "A draft and a queued change share a mutation ID."],
          ["Back online", "The browser batches pending changes for the API."],
          [
            "Synced",
            "The server confirms the write. Staff may still need to act.",
          ],
          [
            "Acknowledged",
            "A receiving staff member confirms receipt. Acceptance is a separate decision.",
          ],
        ]}
      />
      <section className="sync" id="sync">
        <h2>Offline capture and sync</h2>
        <p>
          On the team, I worked on local persistence and synchronization. The
          referral workflow remains independent of network status.
        </p>
        <div className="columns">
          <div>
            <h3>Saved on the device</h3>
            <p>
              The Next.js app saves the handoff and a pending mutation in
              IndexedDB using Dexie. A client mutation ID links them. Staff can
              finish the entry while the receiving facility still has no record
              of it.
            </p>
            <Care path="apps/web/lib/offline/db.ts">Local storage schema</Care>
          </div>
          <div>
            <h3>Synchronized with the server</h3>
            <p>
              The browser sends patient and handoff creation requests in batches
              to Express. The server takes the facility from the session and
              returns a result for each mutation.
            </p>
            <Care path="apps/api/src/modules/sync/sync.service.ts">
              Batch processing
            </Care>
          </div>
        </div>
        <details>
          <summary>Sync results, conflicts and retries</summary>
          <dl>
            <div>
              <dt>Applied or duplicate</dt>
              <dd>
                The server has the record. The receiving team may still need to
                act.
              </dd>
            </div>
            <div>
              <dt>Conflict</dt>
              <dd>
                The app flags conflicting changes for review. It does not merge
                them.
              </dd>
            </div>
            <div>
              <dt>Rejected</dt>
              <dd>The phone marks the rejected change as failed.</dd>
            </div>
            <div>
              <dt>Network failure</dt>
              <dd>
                Each failure delays the next eligible attempt. Retries are
                capped.
              </dd>
            </div>
          </dl>
        </details>
        <div className="sources">
          <Care path="apps/web/lib/offline/sync-engine.ts">Sync engine</Care>
          <Care path="apps/web/lib/offline/sync-engine.test.ts">
            Retry and conflict tests
          </Care>
        </div>
      </section>
      <section className="prose">
        <h2>Roles and handoffs</h2>
        <p>
          Origin staff create referrals. Destination staff handle receiving
          actions. The standard routes check roles, while the batch endpoint
          requires a facility assignment. The server checks an idempotency key
          and writes the handoff, its event and an outbox job together using
          Drizzle and PostgreSQL.
        </p>
        <div className="sources">
          <Care path="apps/api/src/modules/handoffs/handoffs.routes.ts">
            Role checks
          </Care>
          <Care path="apps/api/src/modules/handoffs/handoffs.service.ts">
            Handoff transaction
          </Care>
        </div>
        <p>
          A facility can acknowledge a referral and still need to redirect it.
          The domain module maps each allowed transition to an event. A closed
          handoff has no next state.
        </p>
        <p className="routeExample">Acknowledged → Redirected → Sent</p>
        <Transitions />
        <Care path="packages/domain/src/handoff-state-machine.ts">
          Transition rules
        </Care>
      </section>
      <Product slug="sahay" dashboard />
      <section className="prose">
        <h2>Prototype limits</h2>
        <p>
          The dashboard shows a dispatched referral. The receiving facility has
          yet to acknowledge it. The worker simulates SMS delivery, so an outbox
          record only proves that a message was queued.
        </p>
        <p>
          The public overview leads to staff sign-in. These screenshots show the
          protected screens with local demo data. The Orion repository includes
          tests for duplicate requests, conflicts and offline replay. Offline
          restart on the public deployment remains unverified.
        </p>
        <Care path="apps/web/e2e/offline.spec.ts">Browser replay test</Care>
        <p>
          I’d test the distinction between sync and acknowledgment with staff
          and build a comparison view for conflicting edits after long periods
          offline.
        </p>
      </section>
    </>
  );
}
