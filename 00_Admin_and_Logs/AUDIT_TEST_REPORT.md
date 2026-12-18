# Audit & Test Report

**Reviewed:** `Mini_Project_Final-main` (React/Vite client, Express/Prisma server, SQLite)

## Changes

- Added the four requested admin seed accounts with unique salted scrypt hashes. The shared sign-in form accepts each username or its internal email; login throttling treats both forms as the same account.
- Fixed fresh setup: create the SQLite file before applying Prisma migrations. Updated the SQLite integration fixture to initialize its disposable database.
- Updated the README to describe the actual SQLite setup, marked the old MySQL verification document as historical, and removed two duplicate blank-line runs.
- Reviewed client/server/shared source, responsive breakpoint usage, and button/link wiring. No placeholder `href="#"`, fixed-disabled buttons, or buttons missing both a type and interaction/spread props were found.

## Test results

- Server Vitest: **77 passed** across 6 files, including the SQLite integration suite.
- Client Vitest: **36 passed** across 6 files.
- Server and client TypeScript checks: **passed**.
- Prisma schema validation: **passed**.
- Clean first-run `pnpm setup`: **passed**; migration and seed completed from no `.env` or database file.
- Seeded a disposable database twice: **4/4 accounts verified**, with no duplicate admins.
- Live login requests: **4/4 succeeded** with admin access.
- Production Vite build: **passed**. It reports a 1.96 MB JavaScript chunk (544 KB gzip), above Vite's 500 KB advisory threshold.

## Limits

- The requested passwords are stored only as hashes in source, but they are weak defaults and predictable passwords can still be guessed. Change them before public internet deployment.
- No live browser/WebGL visual pass or external payment-provider test was run; payments remain in the project's sandbox mode.
- The client lint script cannot run as packaged because ESLint is neither declared nor configured. TypeScript checks and test suites were run instead.
- The static responsive/button scan is not a substitute for visual testing at actual phone widths.

