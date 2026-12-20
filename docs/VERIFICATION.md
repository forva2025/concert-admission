# Local verification · Concert admission

## Latest local verification

The application code at `e8a70153c7b0` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:21:54.725Z |
| `npm.cmd test` | 0 | 2026-12-20T09:22:24.997Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:22:48.364Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:12:37.887Z

    Done in 610ms

## npm.cmd test

Exit 0 · 2026-12-20T09:13:12.820Z

    ✔ no partial groups and one admission (10.6321ms)
    ✔ late capture after resale (1.479ms)
    ✔ replacement invalidates old code and void blocks entry (1.3193ms)
    ✔ workers require IPC and relay routes are private (457.3772ms)
    ✔ external database settings cannot start a demo (1.5376ms)
    ✔ service connection scopes reject shared databases (21.1249ms)
    ✔ command limits reset and isolate principals (0.5968ms)
    ✔ concert-admission contract maps public commands to actual handlers (21.3173ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5785.915ms)
    ✔ malformed event and changed rows roll back together (3396.8526ms)
    ✔ stable key survives changed business state but not a different payload or caller (4230.4247ms)
    ✔ each protected retry authenticates again including revocation (5.1946ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (0.7527ms)
    ✔ token expiry, audience, revocation and private child environment (5.9113ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (3655.2201ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (6205.0533ms)
    ✔ React dashboard concert-admission (581.2819ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 29485.7968

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:13:27.929Z

    PASS Concert admission replacePass

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:13:46.288Z

    UI hold Saved
    UI pay Saved
    UI scan Admitted
    PASS browser Concert admission desktop + mobile

## Captured screenshots

- dashboard.png · 73500 bytes · SHA-256 f1b7b8b4b6eee2601ccf3b799754e6ddd4c2ba86500b8559e1ef4ee1e5f691c3
- mobile.png · 46305 bytes · SHA-256 aab955abb860c4ff13a9bba4afdcc4de31b5b5474c502ada286e3ee3b4e79634

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
