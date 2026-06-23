# Contributing to FinanceTracker

Thanks for taking the time to contribute! This document explains how to set up
the project, the quality bar a change has to meet, and how to open a pull
request.

## Prerequisites

- Node.js `>= 22.11.0`
- For native builds: Android Studio (Android) and/or Xcode + CocoaPods (iOS)

## Getting started

```sh
git clone https://github.com/ThQMS/Fintrack-Mobile.git
cd Fintrack-Mobile
npm install
```

Run the app:

```sh
npm start          # Metro bundler
npm run android    # build & run on Android
npm run ios        # build & run on iOS (run `bundle exec pod install` first)
```

## Project layout

The app follows Clean Architecture. Each feature is split into
`domain` / `data` / `presentation` layers. See
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full picture.

## Quality bar

Every change must keep the following green — the CI runs all of them:

```sh
npm run format:check   # Prettier formatting
npm run lint           # ESLint
npm run typecheck      # tsc --noEmit
npm test               # Jest
```

To auto-fix formatting before committing:

```sh
npm run format
```

## Coding standards

- TypeScript everywhere; avoid `any`.
- Domain code returns `Result<T, Failure>` instead of throwing.
- Money is always handled in integer cents (see
  [docs/MONEY_HANDLING.md](docs/MONEY_HANDLING.md)).
- Keep presentation logic in hooks; keep business rules in use cases.

## Commit messages

Use clear, conventional messages, e.g. `feat: add monthly cash-flow chart`,
`fix: round category totals to cents`, `chore: bump react-native`. Avoid
`wip` / `fix` / `asdf`.

## Pull requests

1. Branch off `main` (`feat/...`, `fix/...`).
2. Make sure the quality bar above is green.
3. Fill in the pull request template.
4. Link any related issue (`Closes #123`).

By contributing you agree that your contributions are licensed under the
project's [MIT License](LICENSE).
