# Engine 3 — Interface & Access

**Core subject:** Web Technologies

**Responsibility:** Own browser interaction, web/API boundaries, identity and role-based access, input presentation, and user-visible success/error states. Authoritative business rules and database access stay on the server.

**Important:** this folder contains snapshot copies of assigned files. Canonical runtime files remain at the paths below, relative to this project root; keep the copies synchronized if the project changes.

## Browser shell and pages

Purpose: Routing, authentication pages, dashboards, booking, membership, rules, occupancy, and user flows.

Canonical paths: `client/src/App.tsx`; `client/src/main.tsx`; `client/src/pages/AdminDashboard.tsx`; `AdminLoginPage.tsx`; `AuthPage.tsx`; `BookingHistoryPage.tsx`; `CheckEmailPage.tsx`; `ForgotPasswordPage.tsx`; `GymExplorerPage.tsx`; `GymRulesPage.tsx`; `LandingPage.tsx`; `MemberDashboard.tsx`; `MembershipPage.tsx`; `OccupancyPage.tsx`; `ResetPasswordPage.tsx`; `SecuritySettingsPage.tsx`; `SlotBookingPage.tsx`

## API, state, styling, and components

Purpose: Web API calls, client state, global styling, reusable UI, and the 3D explorer.

Canonical paths: `client/src/api/auth.api.ts`; `booking.api.ts`; `client.ts`; `gym.api.ts`; `mockData.ts`; `client/src/stores/authStore.ts`; `notificationStore.ts`; `client/src/styles/globals.css`; `client/src/components/` (auth, checkout, dashboard, layout, and Three.js scenes/equipment)

## Server access boundary

Purpose: HTTP endpoints, authentication, sessions, access control, and admin/member/trainer APIs.

Canonical paths: `server/src/index.ts`; `server/src/middleware/auth.middleware.ts`; `rateLimit.middleware.ts`; `server/src/utils/session.service.ts`; `jwt.ts`; `server/src/modules/*/*.routes.ts`; `server/src/modules/auth/auth.controller.ts`; `server/src/modules/admin/admin.controller.ts`
