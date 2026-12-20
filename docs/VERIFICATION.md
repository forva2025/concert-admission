# Local verification · Concert admission

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:42:30.630Z

    Done in 116ms

## npm.cmd test

Exit 0 · 2026-12-20T08:46:58.967Z

    ✔ no partial groups and one admission (11.8652ms)
    ✔ late capture after resale (2.0078ms)
    ✔ replacement invalidates old code and void blocks entry (1.2782ms)
    ✔ workers require IPC and relay routes are private (1191.8937ms)
    ✔ external database settings cannot start a demo (1.3303ms)
    ✔ service connection scopes reject shared databases (5.9531ms)
    ✔ command limits reset and isolate principals (2.8765ms)
    ✔ concert-admission contract maps public commands to actual handlers (8.732ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5800.8834ms)
    ✔ malformed event and changed rows roll back together (3996.1706ms)
    ✔ token expiry, audience, revocation and private child environment (10.7586ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (4438.8238ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (6831.9555ms)
    ✔ React dashboard concert-admission (331.6217ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 27417.2809

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:47:16.643Z

    PASS concert_admission 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:50:56.660Z

    PASS Concert admission replacePass

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:42:52.235Z

    UI hold Saved
    UI pay Saved
    UI scan Admitted
    PASS browser Concert admission desktop + mobile

## Captured screenshots

- dashboard.png · 73500 bytes · SHA-256 f1b7b8b4b6eee2601ccf3b799754e6ddd4c2ba86500b8559e1ef4ee1e5f691c3
- mobile.png · 46305 bytes · SHA-256 aab955abb860c4ff13a9bba4afdcc4de31b5b5474c502ada286e3ee3b4e79634

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
