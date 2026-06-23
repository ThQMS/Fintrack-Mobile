import { Result, ok, err } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import {
  CategorySummary,
  TransactionFilters,
  TransactionRepository,
} from '../../../transactions/domain/repositories/transaction-repository.interface';
import { Money } from '../../../transactions/domain/value-objects/money';

/**
 * Aggregates transactions by category for the report period.
 * Derived from `findAll` so the repository contract stays focused.
 */
export class GetCategoryReportUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(
    filters: TransactionFilters,
  ): Promise<Result<CategorySummary[], Failure>> {
    const result = await this.repository.findAll(filters);
    if (result.isErr()) {
      return err(result.error);
    }

    const totals = new Map<
      string,
      { categoryId: string | null; total: Money; transactionCount: number }
    >();
    for (const tx of result.value) {
      if (tx.type !== 'expense') {
        continue;
      }

      const categoryId = tx.categoryId || null;
      const key = categoryId ?? '';
      const current = totals.get(key) ?? {
        categoryId,
        total: Money.zero(),
        transactionCount: 0,
      };

      totals.set(key, {
        ...current,
        total: current.total.add(tx.amount),
        transactionCount: current.transactionCount + 1,
      });
    }

    return ok(Array.from(totals.values()));
  }
}
