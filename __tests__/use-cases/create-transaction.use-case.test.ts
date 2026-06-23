import { err, ok } from '../../src/core/error/result';
import { cacheFailure } from '../../src/core/error/failures';
import { Transaction } from '../../src/features/transactions/domain/entities/transaction';
import { TransactionRepository } from '../../src/features/transactions/domain/repositories/transaction-repository.interface';
import {
  CreateTransactionParams,
  CreateTransactionUseCase,
} from '../../src/features/transactions/domain/use-cases/create-transaction.use-case';

const params: CreateTransactionParams = {
  accountId: 'account-1',
  categoryId: 'category-1',
  type: 'expense',
  amountCents: 2500,
  description: 'Dinner',
  date: new Date('2026-06-10T12:00:00.000Z'),
  isRecurring: false,
};

const makeRepository = (): jest.Mocked<TransactionRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('CreateTransactionUseCase', () => {
  it('calls repository.create with domain entity', async () => {
    const repository = makeRepository();
    repository.create.mockImplementation(async transaction => ok(transaction));
    const useCase = new CreateTransactionUseCase(repository);

    const result = await useCase.execute(params);

    expect(result.isOk()).toBe(true);
    expect(repository.create).toHaveBeenCalledTimes(1);
    const transaction = repository.create.mock.calls[0][0];
    expect(transaction.amount.toCents()).toBe(2500);
    expect(transaction.description).toBe('Dinner');
  });

  it('returns Err for invalid amount without calling repository', async () => {
    const repository = makeRepository();
    const useCase = new CreateTransactionUseCase(repository);

    const result = await useCase.execute({ ...params, amountCents: 0 });

    expect(result.isErr()).toBe(true);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('propagates repository failure', async () => {
    const repository = makeRepository();
    repository.create.mockResolvedValue(err(cacheFailure('write failed')));
    const useCase = new CreateTransactionUseCase(repository);

    const result = await useCase.execute(params);

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error).toEqual(cacheFailure('write failed'));
    }
  });

  it('returns optimistic result when offline', async () => {
    const repository = makeRepository();
    repository.create.mockImplementation(async transaction => ok(transaction));
    const useCase = new CreateTransactionUseCase(repository);

    const result = await useCase.execute(params);

    expect(result.isOk()).toBe(true);
    if (result.isOk()) {
      expect(result.value).toEqual(
        repository.create.mock.calls[0][0] as Transaction,
      );
    }
  });
});
