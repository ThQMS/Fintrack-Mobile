# Money Handling

## Why Not Use Number Directly

JavaScript numbers are floating-point values. They are good for many calculations, but unsafe for money because common decimal operations cannot be represented exactly.

Classic example:

```ts
0.1 + 0.2 !== 0.3;
```

Small rounding errors become visible when totals, balances and charts aggregate many transactions.

## Money Value Object

FinanceTracker stores money as integer cents:

```ts
Money.ofCents(123456); // R$ 1.234,56
```

All domain aggregation uses `Money`:

```ts
const income = Money.ofCents(500000);
const expenses = Money.ofCents(120000);
const balance = income.subtract(expenses);
```

`subtract` returns `Result<Money, InsufficientFundsFailure>` so invalid domain operations are explicit.

## Formatting For Display

Presentation converts `Money` or cents to Brazilian Real only at the UI boundary:

```tsx
<MoneyText cents={transaction.amount.toCents()} />
```

`MoneyText` formats with `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })` and applies semantic color for positive and negative values.
