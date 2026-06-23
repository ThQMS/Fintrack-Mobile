# FinanceTracker

> Offline-first personal finance app for tracking transactions, cash flow and spending by category — built with React Native + TypeScript on a Clean Architecture core.

[![CI](https://github.com/ThQMS/Fintrack-Mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/ThQMS/Fintrack-Mobile/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![React Native](https://img.shields.io/badge/React%20Native-0.86-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6)

## What it does

FinanceTracker lets you record income and expenses and instantly see where your
money goes — monthly summaries, cash-flow trends and category breakdowns. It is
**offline-first**: transactions are persisted locally and reconciled with the
backend when connectivity returns, so the UI never blocks on the network.

## Screenshots

> _Add screenshots / a short demo GIF here once the UI is running._
>
> | Dashboard       | Transactions       | Reports       |
> | --------------- | ------------------ | ------------- |
> | _dashboard.png_ | _transactions.png_ | _reports.png_ |

## Architecture

The app follows **Clean Architecture** with a `Result` pattern. Each feature is
split into `domain` (entities, value objects, use cases), `data` (datasources,
repositories) and `presentation` (screens, hooks, components) layers.

```mermaid
flowchart LR
    UI[Presentation<br/>screens · hooks] --> UC[Domain<br/>use cases]
    UC --> REPO[Repository<br/>interface]
    REPO --> RImpl[Data<br/>repository impl]
    RImpl --> LOCAL[(Local<br/>op-sqlite)]
    RImpl --> REMOTE[Remote<br/>axios API]
```

Domain entities and use cases return `Result<T, Failure>` instead of throwing.
Presentation hooks are the bridge from UI to domain and convert failures into
React Query errors.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/MONEY_HANDLING.md](docs/MONEY_HANDLING.md) and
[docs/OFFLINE_STRATEGY.md](docs/OFFLINE_STRATEGY.md).

## Features

- Offline-first transaction creation with optimistic local persistence.
- `Money` value object stored in integer cents, avoiding float precision bugs.
- Monthly summary, cash flow and category breakdown use cases.
- Dashboard and report charts (victory-native / Skia).
- React Query hooks as the presentation/domain boundary.

## Getting started

Requires **Node.js >= 22.11.0**.

```sh
git clone https://github.com/ThQMS/Fintrack-Mobile.git
cd Fintrack-Mobile
npm install
npm start          # start the Metro bundler
```

### Android

```sh
npm run android
```

### iOS

```sh
bundle install
bundle exec pod install
npm run ios
```

## Scripts

| Script                 | What it does                |
| ---------------------- | --------------------------- |
| `npm start`            | Start the Metro bundler     |
| `npm run android`      | Build & run on Android      |
| `npm run ios`          | Build & run on iOS          |
| `npm run lint`         | ESLint                      |
| `npm run typecheck`    | TypeScript (`tsc --noEmit`) |
| `npm run format`       | Format with Prettier        |
| `npm run format:check` | Verify formatting           |
| `npm test`             | Run the Jest test suite     |

## Tests & quality

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
```

Domain and use-case tests live under `__tests__/domain` and
`__tests__/use-cases`. Component tests use React Native Testing Library. MSW is
configured under `__tests__/msw` for integration-style hook tests. All four
checks run on every push and pull request via
[GitHub Actions](.github/workflows/ci.yml).

## API

The app is designed to work with a backend companion API for auth, transactions
and synchronization. Add the backend repository link here when available.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our
[Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request. To report a
vulnerability, see [SECURITY.md](SECURITY.md).

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
