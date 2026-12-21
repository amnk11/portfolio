import { ArrowUpRight } from "lucide-react";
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
export function Riven() {
  return (
    <>
      <Product slug="riven" />
      <section className="columns">
        <div>
          <h2>Drawing the route</h2>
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
          <h2>Checking the answers</h2>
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
        <h2>One response, two requests</h2>
        <p className="big">
          What if the database saved the response but the browser never received
          the confirmation?
        </p>
        <ol className="timeline">
          <li>
            <strong>First request</strong>
            <p>
              The Express API receives answers and an attempt ID. The service
              checks that the form is published and locks the form and attempt
              pair in PostgreSQL.
            </p>
          </li>
          <li>
            <strong>Database commit</strong>
            <p>
              Drizzle saves the response and a delivery record for each active
              integration in one transaction. The same transaction checks
              uploaded files against their form and field before claiming them.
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
        <div className="worker">
          <strong>After commit · pg-boss</strong>
          <p>
            A separate worker handles deliveries. If it stops, the database
            still records what needs sending. A saved response alone cannot tell
            the creator whether a delivery succeeded.
          </p>
        </div>
        <div className="sources">
          <Form path="packages/services/form-submission/index.ts">
            Inspect the transaction
          </Form>
          <Form path="packages/services/integrations/pgboss.ts">
            Worker scheduling
          </Form>
          <Form path="packages/services/qa/release.integration.ts">
            Duplicate submission tests
          </Form>
        </div>
      </section>
      <Product slug="riven" dashboard />
      <section className="prose">
        <h2>Who can see a response?</h2>
        <p>
          The Next.js workspace lets creators review submissions. Express builds
          the tRPC context from a Better Auth session. Before returning results,
          the service checks form ownership.
        </p>
        <Form path="packages/trpc/server/context.ts">Session context</Form>
        <p>
          The deployment guide separates the web app, API and persistent worker.
          Drizzle migrations track changes to the PostgreSQL schema shared by
          the backend processes. Integration tests cover private forms, skipped
          questions and concurrent writes.
        </p>
        <p>
          I’d give creators a delivery history for each response and let them
          retry just the destination that failed.
        </p>
      </section>
    </>
  );
}
export function Sahay() {
  return (
    <>
      <section className="sync">
        <h2>From the phone to the facility</h2>
        <div className="columns">
          <div>
            <h3>Offline</h3>
            <p>
              The Next.js app saves the handoff and a pending mutation in
              IndexedDB using Dexie. A client mutation ID links them. The
              service worker keeps API responses out of its cache.
            </p>
            <Care path="apps/web/lib/offline/db.ts">Local storage schema</Care>
          </div>
          <div>
            <h3>Back online</h3>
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
        <h3>What comes back to the phone?</h3>
        <dl>
          <div>
            <dt>Applied or duplicate</dt>
            <dd>Mark the local record as synced.</dd>
          </div>
          <div>
            <dt>Conflict</dt>
            <dd>Flag the disagreement for review.</dd>
          </div>
          <div>
            <dt>Rejected</dt>
            <dd>Mark the write as failed.</dd>
          </div>
          <div>
            <dt>Network failure</dt>
            <dd>Increase the delay between retries until the attempt limit.</dd>
          </div>
        </dl>
        <div className="sources">
          <Care path="apps/web/lib/offline/sync-engine.ts">Sync engine</Care>
          <Care path="apps/web/lib/offline/sync-engine.test.ts">
            Retry and conflict tests
          </Care>
        </div>
      </section>
      <Product slug="sahay" />
      <section className="prose">
        <h2>Who has the referral?</h2>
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
        <h2>Dispatched, still waiting</h2>
        <p>
          The dashboard shows a dispatched referral. The receiving facility has
          yet to acknowledge it. The worker simulates SMS delivery, so an outbox
          record only proves that a message was queued.
        </p>
        <p>
          The web app runs on Vercel. The repository includes migrations, a
          staging workflow and tests for authorization, state changes,
          duplicates and the browser queue.
        </p>
        <p>
          I’d test the distinction between sync and acknowledgment with staff
          and build a comparison view for conflicting edits after long periods
          offline.
        </p>
      </section>
    </>
  );
}
