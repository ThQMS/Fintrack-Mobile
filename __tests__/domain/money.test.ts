import { Money } from '../../src/features/transactions/domain/value-objects/money';

describe('Money', () => {
  it('stores in cents without float precision issues', () => {
    expect(Money.ofCents(10 + 20).toCents()).toBe(30);
  });

  it('adds two Money values correctly', () => {
    const result = Money.ofCents(1250).add(Money.ofCents(375));

    expect(result.toCents()).toBe(1625);
  });

  it('returns Err on subtraction below zero', () => {
    const result = Money.ofCents(100).subtract(Money.ofCents(200));

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error._tag).toBe('InsufficientFundsFailure');
    }
  });

  it('multiplies by factor without float error', () => {
    expect(Money.ofCents(999).multiply(0.1).toCents()).toBe(100);
  });

  it('formats to Brazilian Real', () => {
    expect(Money.ofCents(123456).toReais()).toBe(
      new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(1234.56),
    );
  });

  it('parses Brazilian formatted string', () => {
    expect(Money.ofReais('R$ 1.234,56').toCents()).toBe(123456);
  });
});
