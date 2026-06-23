import { Result, ok, err } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import {
  CategorySummary,
  MonthlySummary,
  TransactionRepository,
} from '../repositories/transaction-repository.interface';
import { Transaction } from '../entities/transaction';
import { Money } from '../value-objects/money';

export interface GetMonthlySummaryParams {
  accountId: string;
  year: number;
  month: number;
}

export class GetMonthlySummaryUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(
    params: GetMonthlySummaryParams,
  ): Promise<Result<MonthlySummary, Failure>> {
    const { from, to } = this.monthRange(params.year, params.month);
    const transactionsResult = await this.repository.findAll({
      accountId: params.accountId,
      dateFrom: from,
      dateTo: to,
    });

    if (transactionsResult.isErr()) {
      return err(transactionsResult.error);
    }

    const transactions = transactionsResult.value;
    const income = this.sumByType(transactions, 'income');
    const expenses = this.sumByType(transactions, 'expense');
    const balanceResult = income.subtract(expenses);

    if (balanceResult.isErr()) {
      return err(balanceResult.error);
    }

    return ok({
      income,
      expenses,
      balance: balanceResult.value,
      byCategory: this.summarizeExpensesByCategory(transactions),
      transactionCount: transactions.length,
    });
  }

  private monthRange(year: number, month: number): { from: Date; to: Date } {
    return {
      from: new Date(year, month - 1, 1),
      to: new Date(year, month, 0, 23, 59, 59, 999),
    };
  }

  private sumByType(
    transactions: Transaction[],
    type: 'income' | 'expense',
  ): Money {
    return transactions
      .filter(transaction => transaction.type === type)
      .reduce(
        (total, transaction) => total.add(transaction.amount),
        Money.zero(),
      );
  }

  private summarizeExpensesByCategory(
    transactions: Transaction[],
  ): CategorySummary[] {
    const summaries = new Map<
      string,
      { categoryId: string | null; total: Money; transactionCount: number }
    >();

    for (const transaction of transactions) {
      if (transaction.type !== 'expense') {
        continue;
      }

      const categoryId = transaction.categoryId || null;
      const key = categoryId ?? '';
      const current = summaries.get(key) ?? {
        categoryId,
        total: Money.zero(),
        transactionCount: 0,
      };

      summaries.set(key, {
        ...current,
        total: current.total.add(transaction.amount),
        transactionCount: current.transactionCount + 1,
      });
    }

    return Array.from(summaries.values());
  }
}
