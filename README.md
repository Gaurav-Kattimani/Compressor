# GymVerse 3D

Gym membership and slot booking with a React and Three.js client, Express API and Prisma SQLite storage.

## Run the private working copy

The local project already has dependencies, a generated Prisma client, the copied database and the original private settings. Use a single GymVerse instance on ports 3000 and 5173. From the project root run `pnpm run dev` and open http://localhost:5173. The API health check is http://localhost:3000/health.

The private copy is an independent snapshot. Its database is `src/engine1_db/prisma/gymverse.db`. The root `.env` keeps the original settings. Future writes go to the database of the instance you launch. Keep the database and private settings local.

## Run a fresh checkout or submission ZIP

Use Node.js and pnpm. Verification used Node 24.14.0 and pnpm 12.29.0 on Windows. Run these commands from the extracted project root.

~~~sh
pnpm install --frozen-lockfile
pnpm run setup
pnpm run dev
~~~

Fresh setup creates a root `.env` from `.env.example`, generates Prisma Client, applies the SQLite migration and seeds the catalog, four bootstrap administrators and rolling slots. Configure any private mail credentials locally. For an existing prepared database use `pnpm exec prisma generate` if the client needs regeneration. Setup includes seeding.

## Source layout

| Folder | Contents |
| --- | --- |
| `src/engine1_db` | Prisma schema, SQLite migration, historical MySQL files, seed, setup, connection and transaction helpers |
| `src/engine2_logic` | Booking rules, reward and membership services, slot generation and shared TypeScript policies |
| `src/engine3_web` | Client, public audio, Express routes, controllers, authentication, sessions, mail and payment adapters |
| `src/engine4_tests` | Client and server tests, fixtures, setup and verification reports |

The root manages dependencies, the lockfile, scripts and backend compilation. Prisma resolves the relative SQLite URL from the schema directory. Controllers contain the original request-specific Prisma queries. Both client and API import the same TypeScript policy sources.

## Verification

Run `pnpm test` for both suites, `pnpm run build` for production builds and `pnpm exec prisma validate` for the database schema. The integration suite creates its own temporary SQLite file. See [verification results](src/engine4_tests/reports/Restructure_Verification.md).

## Submission records

The supplied team and theme placeholders are preserved. Complete the roster and gate self-assessments with verified team information. The five gate folders retain their original checklists. The [source path index](00_Admin_and_Logs/Source_Paths.md) translates paths in the original review documents and archived guides.
