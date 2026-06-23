import { err, ok } from '../../src/core/error/result';
import { cacheFailure } from '../../src/core/error/failures';
import { Transaction } from '../../src/features/transactions/domain/entities/transaction';
import {
  TransactionRepository,
} from '../../src/features/transactions/domain/repositories/transaction-repository.interface';
import {
  GetMonthlySummaryUseCase,
} from '../../src/features/transactions/domain/use-cases/get-monthly-summary.use-case';
import { Money } from '../../src/features/transactions/domain/value-objects/money';

const transaction = (
  id: string,
  type: Transaction['type'],
  amountCents: number,
  categoryId: string,
): Transaction => ({
  id,
  accountId: 'account-1',
  categoryId,
  type,
  amount: Money.ofCents(amountCents),
  description: id,
  date: new Date('2026-06-10T12:00:00.000Z'),
  isRecurring: false,
  createdAt: new Date('2026-06-10T12:00:00.000Z'),
});

const makeRepository = (): jest.Mocked<TransactionRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('GetMonthlySummaryUseCase', () => {
  it('calculates balance as income minus expenses', async () => {
    const repository = makeRepository();
    repository.findAll.mockResolvedValue(
      ok([
        transaction('salary', 'income', 500000, 'salary'),
        transaction('food', 'expense', 12000, 'food'),
        transaction('home', 'expense', 88000, 'home'),
      ]),
    );

    const result = await new GetMonthlySummaryUseCase(repository).execute({
      accountId: 'account-1',
      year: 2026,
      month: 6,
    });

    expect(result.isOk()).toBe(true);
    if (result.isOk()) {
      expect(result.value.income.toCents()).toBe(500000);
      expect(result.value.expenses.toCents()).toBe(100000);
      expect(result.value.balance.toCents()).toBe(400000);
    }
  });

  it('returns correct category breakdown', async () => {
    const repository = makeRepository();
    repository.findAll.mockResolvedValue(
      ok([
        transaction('income', 'income', 100000, 'salary'),
        transaction('food-1', 'expense', 12000, 'food'),
        transaction('food-2', 'expense', 8000, 'food'),
        transaction('home', 'expense', 50000, 'home'),
      ]),
    );

    const result = await new GetMonthlySummaryUseCase(repository).execute({
      accountId: 'account-1',
      year: 2026,
      month: 6,
    });

    expect(result.isOk()).toBe(true);
    if (result.isOk()) {
      expect(result.value.byCategory).toEqual([
        {
          categoryId: 'food',
          total: Money.ofCents(20000),
          transactionCount: 2,
        },
        {
          categoryId: 'home',
          total: Money.ofCents(50000),
          transactionCount: 1,
        },
      ]);
    }
  });

  it('returns Err when repository fails', async () => {
    const repository = makeRepository();
    repository.findAll.mockResolvedValue(err(cacheFailure('read failed')));

    const result = await new GetMonthlySummaryUseCase(repository).execute({
      accountId: 'account-1',
      year: 2026,
      month: 6,
    });

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error).toEqual(cacheFailure('read failed'));
    }
  });
});
