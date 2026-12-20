# Concert admission

[![Local tests · 17 passed](docs/tests.svg)](docs/VERIFICATION.md) [![Demo · synthetic](docs/mode.svg)](docs/workflow.md) [![Release · prototype](docs/stage.svg)](#release-limitations)

Hold seats, simulate checkout and validate entry at the gate. Reserve groups of seats atomically, simulate a capture or decline, issue passes and redeem each once. Late capture after expiry produces a simulated refund. Replacing or voiding an unused pass invalidates its old code.

## Features

- Select adjacent or individual seats and place a temporary hold.
- Simulate checkout and inspect passes without charging a payment method.
- Scan a pass at the gate and compare its state with an unused seat.

**[Open the local application](http://127.0.0.1:4150/)** after starting the gateway. A public demo has not been deployed. The local link works only on a machine running this checkout.

## Synthetic demo

Two passes from a single order and one successful gate entry.

[![Concert admission desktop · Two passes from a single order and one successful gate entry.](docs/screenshots/dashboard.png)](docs/screenshots/dashboard.png)

<details>
<summary>Mobile layout at 412 × 915</summary>

![Concert admission in a narrow Chrome viewport](docs/screenshots/mobile.png)

</details>

[Mobile preview](docs/screenshots/mobile.png) · [Workflow details](docs/workflow.md) · [OpenAPI 3.1](docs/openapi.json) · [Operations](docs/OPERATIONS.md) · [Verification evidence](docs/VERIFICATION.md)

The badges summarize a local run and are updated manually. There is no CI result implied. These screenshots are captures from the running React app with synthetic data. The desktop viewport is 1440 × 1120 and the mobile viewport is 412 × 915. Both were captured after a browser reload.

## Run locally

This repository is self-contained. Use Node.js 26 and npm 11. The workspace was tested on Windows with Node 26.15.1. The default backend runs embedded PostgreSQL using PGlite. No PostgreSQL daemon, Docker, API key or external service is needed for the local example.

For a fresh clone, first restore the lockfile using `npm ci --registry=https://registry.npmjs.org`. Skip restoration when the locked dependencies are already present. From the repository root run

```sh
npm run build
npm start
```

Wait for **Ready** and visit [127.0.0.1:4150](http://127.0.0.1:4150/). Stop with Ctrl+C. Use npm.cmd instead of npm if PowerShell blocks script wrappers. Rebuild after changing JSX. Set PORT to choose another loopback port and use that port in your URL. For an empty scratch session on Windows, set `$env:LAB_EPHEMERAL='yes'` before starting. Unset the variable to resume persistent storage. Keep demo mode local and use synthetic data only.

## Reproduce the screenshots

Start with empty scratch storage and the default sample values. The All tab shows the workflow dashboard. The named tabs reduce the visible actions to a service. Scroll to the action cards, submit the steps below in order and wait for each related record to appear.

1. **Reserve seats** in `seating` with `{"seats":"1,2","buyer":"Sam","seconds":"120"}`
2. **Simulate payment** in `checkout` with `{"id":"1","outcome":"captured"}`
3. **Check ticket** in `admission` with `{"code":"1-1","gate":"North"}`

**Expected outcome** — Two purchased seats and one successful scan. The second pass remains available. With existing records, use the IDs and current versions displayed in the tables. The [workflow guide](docs/workflow.md) describes alternate outcomes and edge cases.

## Architecture

This edition packages the original `05-ticketing` project under [app](app). The seating, mock checkout and admission handlers retain their original business logic. The shared project selector has been replaced by a direct React import. The worker runtime, test utilities and storage code live in [core](core). No sibling checkout or parent workspace is required.

```text
React UI → Node HTTP gateway → private child IPC → three Node workers
seating → concert_admission_<workspace>_seating
checkout → concert_admission_<workspace>_checkout
admission → concert_admission_<workspace>_admission
```

The gateway serves the React bundle, validates requests and projects the role-specific action catalog. Each worker imports its own domain code and opens one database. No worker listens on a TCP port. Commands run under a service lock in a transaction. Changes, audit records, deduplication receipts and outgoing events commit together. The parent forwards messages through allowlisted channels. The React client polls for updates and can retry an uncertain write with the same idempotency key.

| Worker | Owned collections | Outgoing operations |
|---|---|---|
| `seating` | holds | checkout.open, checkout.refund, admission.issue, checkout.finish |
| `checkout` | orders, refunds | seating.commit |
| `admission` | passes, scans, changes | None |

- [Dashboard](app/View.jsx) and [task panel](app/Focus.jsx) contain project-specific controls. [React shell](core/ui.jsx) handles sign-in, validation feedback, service selection, retries and record filtering.
- [Application definition](app/app.js) declares the commands. [Policy](app/policy.js) implements ownership and response filtering. [Gateway](core/start.js) and [worker](core/worker.js) form the runtime.
- [SQL migration](core/migrations/001.sql), [domain tables](core/records.js) and [persistence adapter](core/db.js) implement durable records and message handling. Domain rows retain JSONB payloads and selected typed columns and constraints.

### Storage and delivery

Each worker has a separate store. The default PGlite data directory is `.data/` under the repository root. Ephemeral mode uses memory and loses changes at shutdown. Run a single gateway per data directory. The migration creates the inbox, outbox, service lock, audit and version tables. The record adapter builds a `domain_<collection>` table for each collection above, with ordered JSONB rows and selected generated columns. Version 2 binds a database to its project, workspace and service. Do not run the SQL file alone.

A worker processes writes sequentially. The gateway checks each sender for one queued message every 150 ms. A later projection may lag the command response. The three workers share the gateway lifecycle and cannot be deployed as separate network replicas. See [staging instructions](deploy/STAGING.md).

## API reference

Use GET /api for the combined dashboard, GET /v1/{service} for one projection or POST the documented command fields as JSON. The following request is for the local synthetic instance. It persists a write. For an uncertain write, repeat the same command and key with the same identity, workspace, role and input while access still applies. A changed payload can return HTTP 409. A role change can also invalidate a prior receipt. Check the stored state before issuing a new key.

```powershell
$body = '{"seats":"1,2","buyer":"Sam","seconds":"120"}'
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:4150/v1/seating/hold' -ContentType 'application/json' -Headers @{'Idempotency-Key'='sample-001'} -Body $body
```

| Action | POST route | Minimum role | Input fields |
|---|---|---|---|
| Reserve seats | `/v1/seating/hold` | operator | seats, buyer, seconds |
| Simulate payment | `/v1/checkout/pay` | operator | id, outcome |
| Check ticket | `/v1/admission/scan` | admin | code, gate |
| Replace unused pass | `/v1/admission/replacePass` | admin | id, reason |
| Void unused pass | `/v1/admission/voidPass` | admin | id, reason |

Use string values for all fields. Select one value from each enum. The [contract](docs/openapi.json) gives accepted options. Additional ownership and state checks apply. A successful write can precede related records in other services. Inspect [operations](docs/OPERATIONS.md) for status codes and recovery.

## Access and configuration

An unconfigured local run gives a demo administrator access to fixtures. Protected mode requires a private LAB_WORKSPACE plus LAB_IDENTITIES. Use LAB_AUTH=required and the [configuration example](deploy/runtime.example) as a starting point. Never put live credentials in this repository.

- **Viewer** can read permitted projections and cannot issue commands.
- **Operator** can execute the business actions listed above subject to ownership.
- **Admin** can inspect the workspace, access metrics and perform privileged actions. Domain checks such as separate reviewers still apply.

Buyers see their own checkout and passes. Other users see blocked seats without buyer details. Gate scanning, voiding and replacement require admin. Protected issuance uses randomized codes. Local demo codes are deterministic.

Protected requests use Authorization with a bearer token. The server checks a configured digest, workspace, activation, expiry and revocation. Replace or revoke the entry and restart for rotation. The local tab keeps access only in memory. Each deployment serves a single workspace. Separate organizations need separate databases and deployment boundaries.

### External PostgreSQL

Use separate runtime and migrator identities. Only the local PGlite path was exercised here. The following keys are required in their respective processes. Do not set both groups together.

| Database suffix | Migration connection | Restricted runtime connection |
|---|---|---|
| seating | `LAB_MIGRATE_SEATING` | `LAB_PG_SEATING` |
| checkout | `LAB_MIGRATE_CHECKOUT` | `LAB_PG_CHECKOUT` |
| admission | `LAB_MIGRATE_ADMISSION` | `LAB_PG_ADMISSION` |

Follow the [migration and rollback procedure](docs/OPERATIONS.md). With only migration settings and LAB_WORKSPACE run `npm run migrate`. Then start the app with only restricted runtime credentials, matching workspace, LAB_ORIGIN, bearer identities and NODE_ENV=production. Verify ownership and grants before staging. The [Linux service template](deploy/concert-admission.service) has not been deployed. Use an HTTPS reverse proxy on the same host. Do not publicly expose demo mode.

## Tests and operation

Run from the root with local demo defaults and unused test ports. The [local record](docs/VERIFICATION.md) distinguishes the latest build, unit and smoke checks from earlier browser evidence. The protected and browser commands below are optional additional checks.

```sh
npm run build
npm test
npm run test:protected
npm run smoke
npm run test:browser
node core/contracts.js
```

- The test suite exercises domain invariants, React rendering, private routes, token rules, migration behavior and transaction rollback.
- Protected HTTP testing uses temporary principals and races eight identical writes against `seating/hold`. It checks the expected count in `holds`, rejects a changed retry and exercises a different actor.
- Smoke testing starts all workers, calls the HTTP API and checks a project-specific final state. Browser testing clicks real forms, checks stored state and regenerates the previews. It needs an existing Chrome installation. Set CHROME_PATH when Chrome is outside the default Windows location. These two tests share port 15150, so run them sequentially. The protected scenario uses 16150.
- Monitor /live, /ready and admin-only /metrics. When a message is quarantined, investigate the receiver before replay. Back up the three databases together. Never use database files from a running embedded instance as a backup.

## Release limitations

No processor or actual money is involved. Protected pass codes are still stored in readable form. Implement dedicated gate roles, hashed redemption, anti-abuse limits and provider-specific reconciliation before real ticketing.

The current implementation reads complete collections and serializes service writes. Production PostgreSQL, privilege separation on a real server, TLS, disaster recovery, accessibility, multi-user workloads and crash recovery still require staging evidence. No remote service or public demo is configured.
