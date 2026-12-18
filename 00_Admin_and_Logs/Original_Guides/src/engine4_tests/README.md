# Engine 4 — Testing & Validation

**Core subject:** SE & SDLC

**Responsibility:** Own the evidence trail from requirements to planned tests, executed results, defect fixes, retests, and release limitations. Verification checks the other engines; it does not replace their ownership.

**Important:** this folder contains snapshot copies of assigned files. Canonical runtime files remain at the paths below, relative to this project root; keep the copies synchronized if the project changes.

## Client automated tests

Purpose: API, authentication, booking, and UI regression tests plus test setup.

Canonical paths: `client/src/api/client.test.ts`; `client/src/api/mockData.test.ts`; `client/src/pages/AdminLoginPage.test.tsx`; `client/src/pages/AuthPage.test.tsx`; `client/src/pages/SlotBookingPage.test.tsx`; `client/src/tests/regressionUI.test.tsx`; `client/src/test/setup.ts`

## Server automated tests

Purpose: Unit, rule, regression, SQLite integration, and concurrency/recovery evidence.

Canonical paths: `server/src/modules/auth/auth.controller.test.ts`; `server/src/modules/bookings/booking.controller.test.ts`; `server/src/modules/slots/slotGenerator.test.ts`; `server/src/rules/BookingRuleEngine.test.ts`; `server/src/tests/regression75.server.test.ts`; `server/src/tests/sqliteIntegration.test.ts`

## Test/build configuration and results

Purpose: Test commands, compilation settings, locked dependencies, and the latest recorded verification summary.

Canonical paths: `client/vitest.config.ts`; `server/vitest.config.ts`; `client/tsconfig.json`; `server/tsconfig.json`; `shared/tsconfig.json`; `package.json`; `pnpm-workspace.yaml`; `pnpm-lock.yaml`; `AUDIT_TEST_REPORT.md`
