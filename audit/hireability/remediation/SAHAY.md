# Sahay · five separate engineering checks

Read-only triage. Product Sahay, [repository Orion](https://github.com/amnk11/orion/tree/master). [Current checks](http.txt) and [previous browser log](../followup.log). All fixes, isolated fault injection, workflow changes and releases require separate project authorization. Use synthetic test records only.

## 1. Worker URL unavailable · reproduced

- **Evidence and impact.** HTTPS GET /sw.js returned 404 while the overview returned 200. [Next configuration](https://github.com/amnk11/orion/blob/master/apps/web/next.config.js) targets public/sw.js from [app/sw.ts](https://github.com/amnk11/orion/blob/master/apps/web/app/sw.ts). A missing script prevents installation at that URL. It does not establish why the file is absent or imply IndexedDB is unavailable.
- **Reproduce.** Request https://sahaycare.vercel.app/sw.js anonymously, record HTTP status, MIME type and whether the response is JavaScript. Compare the deployed revision and production build output.
- **Action.** Check actual build command, Serwist plugin execution, output inclusion and routing. Fix the first failed boundary. Avoid rewriting the script to HTML.
- **Regression and release gate.** Assert the production artifact contains the worker and the served path returns 200 with a JavaScript MIME type and expected build identity. Repeat on the public host.

## 2. Fresh browser has no registration · reproduced observation

- **Evidence and impact.** Fresh Chromium reported zero registrations after page load on two visits. The earlier log records a script fetch failure. Related to issue 1, but a working URL alone cannot prove registration. No demonstrated cold offline navigation.
- **Reproduce.** Use a new profile without storage, visit the overview, wait for initialization, inspect Application → Service Workers and navigator.serviceWorker.getRegistrations(). Check whether registration is conditional on the route. See [configuration](https://github.com/amnk11/orion/blob/master/apps/web/next.config.js) and [offline browser spec](https://github.com/amnk11/orion/blob/master/apps/web/e2e/offline.spec.ts).
- **Action.** After issue 1, trace the compiled registration client, scope, lifecycle and cache policy. Avoid caching confidential API responses.
- **Regression and release gate.** From a clean authorized demo profile assert an active worker and controller after reload. Disconnect, reopen a previously primed permitted route, queue synthetic data, reconnect and verify one synced entry. Repeat against the released revision and confirm acknowledgment remains separate.

## 3. CI branch mismatch · confirmed configuration

- **Evidence and impact.** GitHub reports master. [CI](https://github.com/amnk11/orion/blob/master/.github/workflows/ci.yml#L1-L7) filters pushes and PR targets to main. [Staging](https://github.com/amnk11/orion/blob/master/.github/workflows/deploy-staging.yml) also needs review. Test files alone cannot establish a gate on master.
- **Reproduce.** Compare repository default_branch to the on filters and inspect checks for a master revision. Other automation could exist.
- **Action.** Align CI with the intended protected branch. Review staging approvals separately before enabling anything that deploys.
- **Regression and release gate.** Verify PR and merge triggers with a harmless authorized change. Require passing type, build and relevant test jobs on the exact candidate SHA. Verify staging provenance independently of any placeholder job.

## 4. Local handoff and queue writes · unconfirmed failure risk

- **Evidence and impact.** [sync-engine.ts lines 139–183](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.ts#L139-L183) awaits two adds without a visible shared transaction there. See [Dexie schema](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/db.ts). If the second fails outside a transaction the phone could show an unscheduled handoff. No loss reproduced.
- **Reproduce in isolation.** Inspect callers for an outer transaction. Force the queue insert to reject after the local insert, reload and compare both stores by mutation ID.
- **Action.** If confirmed, wrap both writes in one Dexie read/write transaction, schedule sync after commit and surface failed saves. Check existing orphan handling separately.
- **Regression and release gate.** Test success, rollback, quota failure and retry. On staging after restart require either one linked pair or neither, with a visible failure. Confirm no duplicate on reconnect.

## 5. Retry while continuously online · unverified

- **Evidence and impact.** [Engine](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.ts#L10-L136) filters by nextAttemptAt and caps attempts at five. Startup and connectivity triggers are visible. A timestamp alone may leave due records idle. Verify other callers and [connectivity monitor](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/connectivity.ts) before concluding a defect.
- **Reproduce in isolation.** Return one transient failure then success. Keep the tab online with no writes or navigation. Advance a controlled clock beyond the due time. Observe request count and queue state.
- **Action.** If needed, schedule the earliest pending deadline after processing, re-evaluate on resume and reconnect, cancel stale timers and retain the single-flight guard.
- **Regression and release gate.** Extend [queue tests](https://github.com/amnk11/orion/blob/master/apps/web/lib/offline/sync-engine.test.ts) with no early attempt, eventual idle retry, repeated failures, attempt cap, auth rejection and sleeping-tab recovery. Validate on the candidate build without manual refresh or a second action.
