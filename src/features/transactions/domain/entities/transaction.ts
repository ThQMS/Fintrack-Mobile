import { Result, ok, err } from '../../../../core/error/result';
import {
  ValidationFailure,
  validationFailure,
} from '../../../../core/error/failures';
import { Money } from '../value-objects/money';
import { TransactionType } from '../value-objects/transaction-type';

export type { TransactionType };

export interface Transaction {
  readonly id: string;
  readonly accountId: string;
  readonly categoryId: string;
  readonly type: TransactionType;
  readonly amount: Money;
  readonly description: string;
  readonly date: Date;
  readonly notes?: string;
  readonly isRecurring: boolean;
  readonly recurringInterval?: 'monthly' | 'weekly' | 'yearly';
  readonly createdAt: Date;
}

// Factory function com validação
export function createTransaction(
  params: Omit<Transaction, 'id' | 'createdAt'>,
): Result<Transaction, ValidationFailure> {
  if (params.amount.toCents() <= 0) {
    return err(
      validationFailure({ amount: ['Amount must be greater than zero'] }),
    );
  }
  if (!params.description.trim()) {
    return err(validationFailure({ description: ['Description is required'] }));
  }
  return ok({
    ...params,
    id: crypto.randomUUID(),
    createdAt: new Date(),
  });
}
