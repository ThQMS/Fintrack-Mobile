# Architecture

## Layers

FinanceTracker follows a Clean Architecture style split into four layers:

```text
Domain -> Application -> Data -> Presentation

Domain
  entities, value objects, repository contracts, Result<T, E>

Application
  use cases with execute()

Data
  repository implementations, API, SQLite, AsyncStorage, Keychain

Presentation
  screens, components, hooks, stores

Dependency rule:

Presentation -----> Application -----> Domain <----- Data
                         |                         |
                         +-------------------------+

Domain never depends on Presentation or Data.
```

Use cases live under `domain/use-cases` and expose an `execute()` method. They accept domain input types and return `Promise<Result<T, Failure>>`. React, axios, AsyncStorage and other infrastructure stay outside the domain.

## Result<T, E>

The app uses `Result<T, E>` instead of `throw/catch` in domain and data boundaries because failures are expected states, not exceptional control flow. Validation errors, offline cache failures and server failures are explicit in function signatures.

This makes use cases predictable:

```ts
const result = await createTransactionUseCase.execute(params);
if (result.isErr()) return result;
```

Presentation hooks convert `Failure` into `Error` only at the React Query boundary, because React Query expects rejected promises.

## Money In Cents

Money is represented as integer cents through the `Money` value object. This prevents floating-point drift such as `0.1 + 0.2 !== 0.3`.

Domain code never aggregates balances with raw numbers. It uses `Money.add`, `Money.subtract` and `Money.multiply`, then converts to display text only in presentation components such as `MoneyText`.
