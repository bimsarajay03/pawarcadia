# Architecture

pawArcadia is designed as a small set of independent backend services sitting behind a single
gateway, with the mobile app (and eventually a web portal) as thin clients. Nothing on the backend
exists yet — this document describes the target shape everything is being built toward.

## System diagram

```mermaid
flowchart TB
    Client((Client))
    WebPortal["Web portal"]
    MobileApp["Mobile app (this repo)"]
    Gateway["API gateway / composer\nValidates JWT, routes requests"]

    Client -- uses --> WebPortal
    Client -- uses --> MobileApp
    WebPortal -- requests --> Gateway
    MobileApp -- requests --> Gateway

    Gateway --> Auth["Auth service\nLogin & sessions"]
    Gateway --> PetProfile["Pet Profile service\nCore pet identity"]
    Gateway --> PetActivity["Pet Activity service\nHealth & activity data"]
    Gateway --> Social["Social service\nCommunity feed"]
    Gateway --> Media["Media service\nS3 + CDN"]

    Auth --> EventBus["Event bus"]
    PetActivity --> EventBus
    Social --> EventBus
    EventBus --> Notification["Notification service"]
```

> Each service is containerized and owns its own database — no service reaches into another
> service's data directly. See [`docs/images/mvp-architecture.png`](images/mvp-architecture.png)
> for the original hand-drawn version this diagram is based on.

## Services

| Service | Responsibility | Status |
|---|---|---|
| Auth | Login, signup, sessions, JWT issuance | 🟡 Mocked client-side (see below) |
| Pet Profile | Core pet identity — name, species, breed, birthday | ⚪ Not started |
| Pet Activity | Health records, reminders, activity log, appointments | ⚪ Not started |
| Social | Friend graph, feed, posts | ⚪ Not started |
| Media | Pet photo/video storage (S3 + CDN) | ⚪ Not started |
| Notification | Push + email, triggered off the event bus | ⚪ Not started |
| API Gateway | Routing, JWT validation, TLS | ⚪ Not started |
| Event bus | Pub/sub between services | ⚪ Not started |

Two services outside the original diagram but named in the stack notes below (Booking and
Payments) will likely be needed once walker/sitter/vet booking goes from mocked to real — see
[`STACK.md`](STACK.md).

## Why Auth is mocked, not the rest

The mobile app currently talks to a **local mock Auth client**
([`src/services/auth-client.ts`](../src/services/auth-client.ts)) instead of a real backend. It
has the exact async signature (`signUp`, `logIn`, throws on failure, returns `{ token, user }`) a
real Auth service would have, so swapping in a real `fetch()` call later is a one-file change —
no screen code needs to touch it.

Every other service in the diagram above is **not implemented at all**. Pet, activity, health,
social, and booking data in the app come from static fixtures in
[`src/mocks/`](../src/mocks/) held in a React context
([`src/context/pet-store-context.tsx`](../src/context/pet-store-context.tsx)). This was a
deliberate scoping decision to get the full UI built and demo-able before investing in backend
infrastructure — see [`PROGRESS.md`](PROGRESS.md) for what's next.

## Frontend structure

```
src/
  app/                    expo-router routes (file-based)
    (auth)/               login, signup — shown when signed out
    (app)/
      (tabs)/              Home, Activities, Health, Social, Profile
      *.tsx                modal screens (booking, pet wiki, care guide, ...)
  components/
    ui/                    generic primitives (Button, TextField, Card, Tag, ...)
    app/                   composite app components (header, pet switcher, tab bar, ...)
  context/                 SessionProvider, PetStoreProvider, ThemeOverrideProvider
  services/                auth-client.ts (mock, swap for real API here)
  mocks/                   static fixture data
  utils/                   selectors/formatters (pet-selectors, storage, activity-icon)
  constants/               design tokens (colors, type, spacing)
```

Routing uses expo-router's `Stack.Protected` pattern: the root layout shows the `(auth)` group
when there's no session and the `(app)` group when there is, driven by
[`src/context/session-context.tsx`](../src/context/session-context.tsx).
