import { useQuery } from '@tanstack/react-query';
import { getContainer } from '../../../../core/di/container';
import { DashboardSummary } from '../../domain/use-cases/get-dashboard-summary.use-case';
import { mapFailureToError } from '../../../../shared/utils/failure.utils';

/** React Query hook backed by the GetDashboardSummary use-case. */
export function useDashboardSummary(accountId: string) {
  const { getDashboardSummaryUseCase } = getContainer();

  return useQuery<DashboardSummary>({
    queryKey: ['dashboard', accountId],
    enabled: !!accountId,
    queryFn: async () => {
      const result = await getDashboardSummaryUseCase.execute({ accountId });
      if (result.isErr()) {
        throw mapFailureToError(result.error);
      }
      return result.value;
    },
    staleTime: 5 * 60 * 1000,
  });
}
