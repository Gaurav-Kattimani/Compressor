# Engine 2 — Logic & Rule

**Core subject:** DS & Programming

**Responsibility:** Own deterministic business decisions, calculations, date/time rules, data structures, and rule explanations. E2 returns an explicit decision and reason; E1 persists approved results and E3 presents them.

**Important:** this folder contains snapshot copies of assigned files. Canonical runtime files remain at the paths below, relative to this project root; keep the copies synchronized if the project changes.

## Shared rules and policy

Purpose: Shared typed policies, time/date behavior, membership calculations, validation, and QR payload rules.

Canonical paths: `shared/src/policyConfig.ts`; `shared/src/gymTime.ts`; `shared/src/membershipBenefits.ts`; `shared/src/passwordPolicy.ts`; `shared/src/qrPayload.ts`; `shared/src/index.ts`

## Server rule modules

Purpose: Eligibility decisions, date handling, slot generation, benefits, and rewards.

Canonical paths: `server/src/rules/BookingRuleEngine.ts`; `server/src/utils/slotDate.ts`; `server/src/utils/slotGenerator.service.ts`; `server/src/utils/membershipBenefits.service.ts`; `server/src/utils/rewards.service.ts`

## Rule integration and tests

Purpose: Connects rules to APIs and supplies unit/regression cases; shared with Engines 1, 3, and 4.

Canonical paths: `server/src/modules/bookings/booking.controller.ts`; `server/src/modules/slots/slot.controller.ts`; `server/src/modules/memberships/membership.controller.ts`; `server/src/rules/BookingRuleEngine.test.ts`; `server/src/modules/slots/slotGenerator.test.ts`; `server/src/tests/regression75.server.test.ts`
