# One form submission, two concurrent requests

Self-directed Riven engineering example. This is a retrospective acceptance brief derived from the implementation. It describes no client order, timeline or historical conversation.

**Problem.** A customer completes a form. A slow reply makes the browser repeat the submission. Treating both requests as new leads could queue the same follow-up twice.

**Requirement.** Recognize the same submission attempt while allowing a future intentional submission. Store delivery intent with the response so the worker can handle delivery later.

**Acceptance check.** Use a published form with one active Google Sheets destination. Submit valid answers twice concurrently with the same form and attempt ID. Both calls must return the same response ID. Query delivery records for that response and expect one.

**Implementation at [3f568c3](https://github.com/amnk11/riven/tree/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661)**

- [Browser](https://github.com/amnk11/riven/blob/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661/apps/web/components/public-form/usePublicFormEngine.ts#L235-L236) retains an attempt ID for the retry.
- [Submission service](https://github.com/amnk11/riven/blob/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661/packages/services/form-submission/index.ts#L25-L90) locks the form and attempt pair in PostgreSQL. A later matching request finds the existing result. New response and delivery records share a transaction.
- [Worker](https://github.com/amnk11/riven/blob/main/packages/services/integrations/pgboss.ts) handles delivery outside the customer request.

**Recorded verification.** The [integration test](https://github.com/amnk11/riven/blob/3f568c37f2fbc0078d77c0ef5fa3808d1ec31661/packages/services/qa/release.integration.ts#L142-L151) uses Promise.all, compares the IDs and checks the associated delivery query with toHaveLength(1). The [release gate](https://github.com/amnk11/riven/actions/runs/50648274831/job/156283748524) passed the service integration step. This review checked the source and CI status without rerunning Riven.

**Handover.** Preserve the same ID across retries, keep the unique index and run the worker independently. For regression checks use a disposable test database, apply the repository migrations and run the service integration suite as specified in CI. Never use production data. Check delivery state before replaying a failed integration. A new ID or browser reload may start another attempt. A provider accepting a write before confirmation is lost remains a separate failure case. No external exactly-once guarantee.
