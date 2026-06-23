import { createTransaction } from '../../src/features/transactions/domain/entities/transaction';
import { Money } from '../../src/features/transactions/domain/value-objects/money';

const validParams = {
  accountId: 'account-1',
  categoryId: 'category-1',
  type: 'expense' as const,
  amount: Money.ofCents(1500),
  description: 'Groceries',
  date: new Date('2026-06-15T12:00:00.000Z'),
  isRecurring: false,
};

describe('createTransaction', () => {
  it('creates valid transaction with ok result', () => {
    const result = createTransaction(validParams);

    expect(result.isOk()).toBe(true);
    if (result.isOk()) {
      expect(result.value.description).toBe('Groceries');
      expect(result.value.amount.toCents()).toBe(1500);
      expect(result.value.id).toBe('00000000-0000-4000-8000-000000000001');
    }
  });

  it('returns ValidationFailure for zero amount', () => {
    const result = createTransaction({
      ...validParams,
      amount: Money.zero(),
    });

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error._tag).toBe('ValidationFailure');
      expect(result.error.errors.amount).toContain(
        'Amount must be greater than zero',
      );
    }
  });

  it('returns ValidationFailure for empty description', () => {
    const result = createTransaction({
      ...validParams,
      description: '   ',
    });

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error._tag).toBe('ValidationFailure');
      expect(result.error.errors.description).toContain(
        'Description is required',
      );
    }
  });
});
