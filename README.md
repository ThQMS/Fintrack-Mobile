# FinanceTracker

![React Native](https://img.shields.io/badge/React%20Native-0.86-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

FinanceTracker is a personal finance control app built with React Native and TypeScript. It tracks transactions, monthly summaries, cash flow and category distribution with an offline-first data flow.

## Architecture

The app follows Clean Architecture with a Result pattern:

```text
Domain -> Application -> Data -> Presentation
```

Domain entities and use cases return `Result<T, Failure>` instead of throwing. Presentation hooks are the bridge from UI to domain and convert failures into React Query errors.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Features

- Offline-first transaction creation with optimistic local persistence.
- `Money` value object stored in integer cents, avoiding float precision bugs.
- Monthly summary, cash flow and category breakdown use cases.
- Dashboard and report charts.
- React Query hooks as the presentation/domain boundary.

## Getting Started

Install dependencies:

```sh
npm install
```

Start Metro:

```sh
npm start
```

### Android

```sh
npm run android
```

### iOS

Install pods first:

```sh
bundle install
bundle exec pod install
```

Run the app:

```sh
npm run ios
```

## Running Tests

```sh
npm test
```

Domain and use-case tests live under `__tests__/domain` and `__tests__/use-cases`. Component tests use React Testing Library. MSW is configured under `__tests__/msw` for integration-style hook tests.

## API

The app is designed to work with a backend companion API for auth, transactions and synchronization. Add the backend repository link here when available.
