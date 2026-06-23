import { useQuery } from '@tanstack/react-query';
import { getContainer } from '../../../../core/di/container';
import {
  CashFlowData,
  CashFlowMonths,
  CategorySummary,
} from '../../../transactions/domain/repositories/transaction-repository.interface';
import { mapFailureToError } from '../../../../shared/utils/failure.utils';

export interface ReportsData {
  period: CashFlowData[];
  byCategory: CategorySummary[];
}

/** Loads period (cash-flow) + by-category reports for an account. */
export function useReports(accountId: string, months: CashFlowMonths = 6) {
  const c = getContainer();

  return useQuery<ReportsData>({
    queryKey: ['reports', accountId, months],
    enabled: !!accountId,
    queryFn: async () => {
      const period = await c.getPeriodReportUseCase.execute(accountId, months);
      if (period.isErr()) {
        throw mapFailureToError(period.error);
      }
      const byCategory = await c.getCategoryReportUseCase.execute({
        accountId,
      });
      if (byCategory.isErr()) {
        throw mapFailureToError(byCategory.error);
      }
      return { period: period.value, byCategory: byCategory.value };
    },
    staleTime: 5 * 60 * 1000,
  });
}
