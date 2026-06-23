import { err, ok, Result } from '../../../../core/error/result';
import {
  Failure,
  ValidationFailure,
  validationFailure,
} from '../../../../core/error/failures';
import {
  Transaction,
  createTransaction,
  TransactionType,
} from '../entities/transaction';
import { Money } from '../value-objects/money';
import { TransactionRepository } from '../repositories/transaction-repository.interface';

export interface CreateTransactionParams {
  accountId: string;
  categoryId: string;
  type: TransactionType;
  amountCents: number;
  description: string;
  date: Date;
  notes?: string;
  isRecurring?: boolean;
  recurringInterval?: 'monthly' | 'weekly' | 'yearly';
}

export class CreateTransactionUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(
    params: CreateTransactionParams,
  ): Promise<Result<Transaction, Failure>> {
    const moneyResult = this.validateAmount(params.amountCents);
    if (moneyResult.isErr()) {
      return moneyResult;
    }

    const transactionResult = createTransaction({
      accountId: params.accountId,
      categoryId: params.categoryId,
      type: params.type,
      amount: moneyResult.value,
      description: params.description.trim(),
      date: params.date,
      notes: params.notes,
      isRecurring: params.isRecurring ?? false,
      recurringInterval: params.recurringInterval,
    });

    if (transactionResult.isErr()) {
      return err(transactionResult.error);
    }

    return this.repository.create(transactionResult.value);
  }

  private validateAmount(cents: number): Result<Money, ValidationFailure> {
    if (!Number.isInteger(cents) || cents <= 0) {
      return err(
        validationFailure({
          amount: ['Amount must be a positive integer in cents'],
        }),
      );
    }
    return ok(Money.ofCents(cents));
  }
}
