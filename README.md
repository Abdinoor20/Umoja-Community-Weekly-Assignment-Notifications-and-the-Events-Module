# Umoja Community — Weekly Assignment: Notifications and Events

This package contains the Week 6 implementation for a NestJS API + React/TypeScript web app.
It is designed to be merged into the existing `umoja-community` project from Weeks 1–5.

## Included
- Shared frontend `apiFetch` helper.
- MongoDB notification schema, service, controller, and `membership.joined` event listener.
- Events API module, manifest, feature flag, DTOs, and contract test.
- Events frontend module with list/detail/create/register flows and module registration.
- Integration notes and environment variables.

## Assumptions
- API uses NestJS, Mongoose, `@nestjs/config`, and the existing `/api` global prefix.
- Authentication from Week 3 exposes `req.user` with an `id` or `_id`.
- The web app uses React Router and has `core/modules.tsx` with a `PlatformModule` registry.
- Existing Community membership code emits `membership.joined` with `{ userId, communityId }`.
- The API is available to the web app through `VITE_API_BASE_URL` (leave empty when using a same-origin proxy).

If your Week 1–5 files use different class names or import paths, keep the implementation and adjust only those imports/registration points.

## Install / merge
1. Copy the `apps/` and `tests/` folders into the matching locations in your repository.
2. Register `NotificationsModule` and `EventsModule` in the API root module.
3. Add `EventsPlatformModule` to the web platform module registry.
4. Ensure the membership join service emits `membership.joined`.
5. Add the `events` feature flag to your API/web environment configuration.
6. Run the commands below.

## Environment
API `.env`:
```env
EVENTS_ENABLED=true
```
Web `.env`:
```env
VITE_API_BASE_URL=
VITE_EVENTS_ENABLED=true
```

## Suggested commands
```bash
# API
npm test -- --runInBand
npm run test:e2e

# Web
npm run build
```

The contract test uses Jest and Supertest. If your repository uses Vitest or a different test setup, adapt the test runner while preserving the assertions.
