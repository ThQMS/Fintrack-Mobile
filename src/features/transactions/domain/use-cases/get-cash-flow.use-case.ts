import { Result, ok, err } from '../../../../core/error/result';
import { Failure, validationFailure } from '../../../../core/error/failures';
import {
  CashFlowData,
  CashFlowMonths,
  TransactionRepository,
} from '../repositories/transaction-repository.interface';
import { Money } from '../value-objects/money';

export interface GetCashFlowParams {
  accountId: string;
  months: CashFlowMonths;
}

export class GetCashFlowUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(
    params: GetCashFlowParams,
  ): Promise<Result<CashFlowData[], Failure>> {
    if (!this.isAllowedMonths(params.months)) {
      return err(
        validationFailure({
          months: ['Months must be 3, 6, or 12'],
        }),
      );
    }

    const now = new Date();
    const start = new Date(
      now.getFullYear(),
      now.getMonth() - params.months + 1,
      1,
    );
    const end = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999,
    );
    const transactionsResult = await this.repository.findAll({
      accountId: params.accountId,
      dateFrom: start,
      dateTo: end,
    });

    if (transactionsResult.isErr()) {
      return err(transactionsResult.error);
    }

    const buckets = new Map<string, { income: Money; expenses: Money }>();

    for (let index = 0; index < params.months; index += 1) {
      const date = new Date(start.getFullYear(), start.getMonth() + index, 1);
      buckets.set(this.monthKey(date), {
        income: Money.zero(),
        expenses: Money.zero(),
      });
    }

    for (const transaction of transactionsResult.value) {
      const key = this.monthKey(transaction.date);
      const bucket = buckets.get(key);
      if (!bucket) {
        continue;
      }

      if (transaction.type === 'income') {
        buckets.set(key, {
          ...bucket,
          income: bucket.income.add(transaction.amount),
        });
      }

      if (transaction.type === 'expense') {
        buckets.set(key, {
          ...bucket,
          expenses: bucket.expenses.add(transaction.amount),
        });
      }
    }

    const cashFlow: CashFlowData[] = [];
    for (const [month, bucket] of buckets.entries()) {
      const netResult = bucket.income.subtract(bucket.expenses);
      if (netResult.isErr()) {
        return err(netResult.error);
      }

      cashFlow.push({
        month,
        income: bucket.income,
        expenses: bucket.expenses,
        net: netResult.value,
      });
    }

    return ok(cashFlow);
  }

  private isAllowedMonths(months: number): months is CashFlowMonths {
    return months === 3 || months === 6 || months === 12;
  }

  private monthKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }
}
