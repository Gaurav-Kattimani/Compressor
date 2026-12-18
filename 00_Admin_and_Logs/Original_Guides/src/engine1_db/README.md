# Engine 1 — Data & Integrity

**Core subject:** DBMS

**Responsibility:** Own durable data structures and integrity rules: schema, keys, constraints, migrations, seed data, and atomic persistence. The browser must not connect directly to the database.

**Important:** this folder contains snapshot copies of assigned files. Canonical runtime files remain at the paths below, relative to this project root; keep the copies synchronized if the project changes.

## Primary schema and data setup

Purpose: Schema, migration, seed, connection, and clean initialization.

Canonical paths: `server/prisma/schema.prisma`; `server/prisma/migrations/20261213155553_init_sqlite/migration.sql`; `server/prisma/seed.ts`; `server/src/config/database.ts`; `server/src/scripts/setupDb.ts`

## Transactions and persistent operations

Purpose: Transactional writes and database-backed controller operations; shared with Engines 2 and 3.

Canonical paths: `server/src/utils/sqliteTransaction.ts`; `server/src/modules/bookings/booking.controller.ts`; `server/src/modules/members/member.controller.ts`; `server/src/modules/memberships/membership.controller.ts`; `server/src/modules/admin/admin.controller.ts`; `server/src/modules/slots/slot.controller.ts`; `server/src/modules/gym/gym.controller.ts`; `server/src/modules/achievements/achievement.controller.ts`

## Data validation tests

Purpose: Real SQLite integration, persistence, rollback, and related regression evidence.

Canonical paths: `server/src/tests/sqliteIntegration.test.ts`; `server/src/modules/bookings/booking.controller.test.ts`; `server/src/modules/auth/auth.controller.test.ts`; `server/src/modules/slots/slotGenerator.test.ts`
