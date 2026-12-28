# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep React routes and reusable page components in `octofit-tracker/frontend/src`, with a shared API client responsible for relative `/api` requests and the `VITE_API_BASE_URL` override.
- Logic tier decision: Implement focused Express routes and services in `octofit-tracker/backend/src` for the four API capabilities; return explicit `4xx` responses for invalid input and preserve separation from Mongoose persistence.
- Data tier decision: Define validated Mongoose schemas for users, teams, activities, and workouts, then use seed data that is representative and idempotent so local runs and tests remain repeatable.
- Activity tracking approach: Validate Mongoose IDs and referenced users and teams before creating an activity; compute positive points and set `occurredAt` when a valid activity is submitted.
- Team management approach: Require a team name and mascot, default members to an empty array, accept existing member IDs on creation, and return teams with their member IDs.
- Leaderboard approach: Aggregate activity points by team, sort totals highest first, and add 1-based ranks to each returned team entry.
- Workout suggestions approach: Match the requested seeded user's email, select workouts from the user's fitness goal or recent activity focus, include an explanatory reason, and return a deliberate `4xx` for unknown users.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - 1 test passes and 4 fail because required User, Team, Activity, and Workout fields are not fully validated yet. The seed-data test already passes.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - All 4 tests fail: activity and team validation produce `501` placeholders instead of `400`; leaderboard output is empty; workout matching returns the wrong focus. These failures indicate incomplete route/service implementation.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - All 15 tests fail because the presentation does not yet render API data or consistently provide loading, empty, and accessible error states.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Run after the API implementation; failures indicate TypeScript, import, or Express route/service issues.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Run after the presentation implementation; failures indicate React, Router, TypeScript, or Vite integration issues.
