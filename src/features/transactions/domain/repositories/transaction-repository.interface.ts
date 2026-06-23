import { Result } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { Transaction } from '../entities/transaction';
import { TransactionType } from '../value-objects/transaction-type';
import { Money } from '../value-objects/money';

export interface TransactionFilters {
  accountId?: string;
  categoryId?: string;
  type?: TransactionType;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

export interface MonthlySummary {
  income: Money;
  expenses: Money;
  balance: Money;
  byCategory: CategorySummary[];
  transactionCount: number;
}

export interface CategorySummary {
  categoryId: string | null;
  total: Money;
  transactionCount: number;
}

/** One month of aggregated cash flow (used by dashboard / reports charts). */
export interface CashFlowData {
  month: string;
  income: Money;
  expenses: Money;
  net: Money;
}

export type CashFlowMonths = 3 | 6 | 12;

export interface TransactionRepository {
  findAll(
    filters?: TransactionFilters,
  ): Promise<Result<Transaction[], Failure>>;
  findById(id: string): Promise<Result<Transaction, Failure>>;
  create(transaction: Transaction): Promise<Result<Transaction, Failure>>;
  update(
    id: string,
    updates: Partial<Transaction>,
  ): Promise<Result<Transaction, Failure>>;
  delete(id: string): Promise<Result<void, Failure>>;
}
