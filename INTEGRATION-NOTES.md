# API integration checklist

In `app.module.ts`:
- Import `EventEmitterModule.forRoot()` once if it is not already configured.
- Import `NotificationsModule` and `EventsModule`.
- Ensure `ConfigModule.forRoot({ isGlobal: true })` is present.

In the membership join service, after successfully creating membership, emit:
```ts
this.eventEmitter.emit("membership.joined", {
  userId,
  communityId,
  communityName,
});
```

If the Week 3 guard lives somewhere other than `../auth/guards/jwt-auth.guard`, update the two controller imports.

The `eventsManifest.enabled` function documents the feature flag contract. If the project uses a central manifest registry, add `eventsManifest` there and use the same `EVENTS_ENABLED` value to conditionally expose the module.
