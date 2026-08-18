# Current progress

Last updated 2026-08-18.

## Done

- **App shell** — expo-router with an auth-gated `Stack.Protected` split between a `(auth)` group
  (login/signup) and an `(app)` group (tabs + modals), a custom floating bottom tab bar, dark
  mode with a manual override on top of system preference.
- **Auth (mocked, real-shaped)** — signup/login/logout against a local mock client
  (`src/services/auth-client.ts`) with a seeded demo account
  (`alex@pawarcadia.app` / `pawarcadia`). Session persisted via SecureStore (native) /
  localStorage (web). Built to be swapped for a real API with no screen changes.
- **All MVP screens, wired to mock data:**
  - Home — pet switcher, today's schedule with toggleable reminders, quick actions, extensions
    teaser
  - Activities — filterable log, weekly chart, live walker/sitter booking card, log-activity form
  - Health — weight trend chart, vaccinations table (computed due/overdue status), medicine
    reminders, appointments
  - Social — stories, friend requests, feed with like toggling, friend suggestions
  - Profile — real signed-in user, pet list, dark mode toggle, sign out
  - Modals — Add Pet, Pet Wiki scan (simulated idle → scanning → result), Care Instructions,
    Extension detail, Services, Hire Walker/Sitter, Track Walker/Session (simulated live staged
    booking), Book Appointment
- **Design system** — ported from the v2 mockups: color/typography/spacing tokens, Baloo 2 +
  Nunito Sans fonts, light/dark palettes.
- Verified manually in-browser: signup → login → full navigation → sign out; activity logging;
  booking flow through live-stage simulation; dark mode toggle.

## Not started

Everything backend. See [`ARCHITECTURE.md`](ARCHITECTURE.md) and [`STACK.md`](STACK.md) for the
target shape.

- [ ] Real Auth service (NestJS + Postgres + Prisma + JWT) — the one piece the mock client is
      built to be swapped for first
- [ ] Pet Profile service
- [ ] Pet Activity service (health/reminders/appointments — currently the biggest mock surface)
- [ ] Social service
- [ ] Media service (S3/R2 + CDN) — post/pet photos are placeholder icons today, no real uploads
- [ ] Booking/Payments (walker, sitter, vet, groomer booking is a fully client-side simulation
      right now — no real matching, payment, or provider accounts)
- [ ] API Gateway (Traefik) + JWT validation middleware
- [ ] Event bus (RabbitMQ) + Notification service (push/email)
- [ ] Monorepo migration (Turborepo) once a second (backend) app joins this repo
- [ ] CI, deployment, observability

## Known gaps / things to watch

- Pet/activity/social data lives in a single in-memory `PetStoreProvider` — it resets on every
  reload and isn't scoped per signed-in user. Fine for demoing the UI; will need to move to real
  API calls together with the backend services above.
- Booking "live tracking" (walker/sitter stage progression) advances on a fixed client-side timer,
  not real events — the stage enum (`Matched → On the way → Walking now → Completed`, etc.) is a
  reasonable contract to keep once it's driven by the real event bus.
- No automated tests yet.
