import { useQuery } from '@tanstack/react-query';
import { getContainer } from '../../../../core/di/container';
import { MonthlySummary } from '../../domain/repositories/transaction-repository.interface';
import {
  GetMonthlySummaryParams,
} from '../../domain/use-cases/get-monthly-summary.use-case';
import { mapFailureToError } from '../../../../shared/utils/failure.utils';

/** React Query hook backed by the GetMonthlySummary use-case. */
export function useMonthlySummary(params: GetMonthlySummaryParams) {
  const { getMonthlySummaryUseCase } = getContainer();

  return useQuery<MonthlySummary>({
    queryKey: ['monthly-summary', params],
    enabled: !!params.accountId,
    queryFn: async () => {
      const result = await getMonthlySummaryUseCase.execute(params);
      if (result.isErr()) {
        throw mapFailureToError(result.error);
      }
      return result.value;
    },
    staleTime: 5 * 60 * 1000,
  });
}
