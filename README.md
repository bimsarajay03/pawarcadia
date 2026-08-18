# pawArcadia

A mobile-first pet care app — pet profiles, daily activity/health tracking, a social feed, and
booking walkers/sitters/vets/groomers, all in one place.

This repo currently holds the **mobile app only**, built with Expo + React Native. It runs
end-to-end today against mock data with one real (locally-mocked) piece — auth — built to be
swapped for a real backend without touching screen code. See
[`docs/PROGRESS.md`](docs/PROGRESS.md) for exactly what's built vs. planned, and
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for where this is headed.

## Quick start

Requires Node 20+ and npm. iOS builds need Xcode + a simulator; Android builds need Android
Studio. The web target needs nothing extra.

```bash
git clone <this-repo-url>
cd pawarcadia
npm install
npx expo start
```

Then in the terminal that opens, press `w` for web, `i` for iOS simulator, or `a` for Android
emulator — or scan the QR code with Expo Go on a physical device.

Once the app loads, sign in with the seeded demo account:

```
email:    alex@pawarcadia.app
password: pawarcadia
```

(there's also a "Use demo account" button on the login screen), or sign up with any email —
signup/login run against a local mock, no backend or network connection required.

### Other useful commands

```bash
npm run ios       # expo start --ios
npm run android    # expo start --android
npm run web        # expo start --web
npm run lint       # expo lint
```

## Project structure

```
src/
  app/                    expo-router routes (file-based routing)
    (auth)/                login, signup
    (app)/
      (tabs)/               Home, Activities, Health, Social, Profile
      *.tsx                 modal screens (booking flow, pet wiki, care guide, ...)
  components/
    ui/                     generic UI primitives
    app/                    composite app components (header, tab bar, pet switcher, ...)
  context/                  session, pet store, theme override providers
  services/                 auth-client.ts — the one thing currently talking to a "backend"
  mocks/                    static fixture data (pets, social, providers, extensions)
  utils/                    selectors, formatters, storage helpers
  constants/                design tokens (color, type, spacing)
docs/                       architecture, stack, and progress notes
```

Full breakdown in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Current progress

See [`docs/PROGRESS.md`](docs/PROGRESS.md) for the full checklist. Short version: the entire
mobile UI is built and navigable against mock data; nothing on the backend exists yet. Auth is the
one exception — it's a local mock, but shaped exactly like a real API call so it can be swapped in
later without touching any screen.

## Docs

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — target system diagram, service breakdown,
  frontend structure
- [`docs/STACK.md`](docs/STACK.md) — tech stack, built and planned
- [`docs/PROGRESS.md`](docs/PROGRESS.md) — what's done, what's next, known gaps

## Contributing

This is an early-stage project — no formal process yet. Pull requests welcome; for anything
non-trivial, open an issue or ping in the team chat first so we don't duplicate work, especially
around the backend services nobody's started yet.

## License

MIT — see [`LICENSE`](LICENSE).
