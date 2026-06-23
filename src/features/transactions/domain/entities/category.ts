import { UUID } from '../../../../core/types/common';
import { TransactionType } from '../value-objects/transaction-type';

/** A category used to classify transactions (e.g. "Groceries", "Salary"). */
export interface Category {
  readonly id: UUID;
  readonly name: string;
  readonly type: TransactionType;
  readonly icon?: string;
  readonly color?: string;
}
