# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Offline-first transaction creation with optimistic local persistence.
- `Money` value object stored in integer cents to avoid float precision bugs.
- Monthly summary, cash flow and category breakdown use cases.
- Dashboard and report charts (victory-native).
- React Query hooks as the presentation/domain boundary.
- Project documentation under `docs/` (architecture, money handling, offline
  strategy).
- Tooling: ESLint, Prettier, TypeScript strict checks, Jest test suite, and a
  GitHub Actions CI running format, lint, typecheck and tests.
- Community health files: `CONTRIBUTING`, `CODE_OF_CONDUCT`, `SECURITY`, issue
  and pull request templates, and Dependabot.

[Unreleased]: https://github.com/ThQMS/Fintrack-Mobile/commits/main
