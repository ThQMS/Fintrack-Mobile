import { useQuery } from '@tanstack/react-query';
import { getContainer } from '../../../../core/di/container';
import { TransactionFilters } from '../../domain/repositories/transaction-repository.interface';
import { Transaction } from '../../domain/entities/transaction';
import { mapFailureToError } from '../../../../shared/utils/failure.utils';

export const transactionKeys = {
  all: ['transactions'] as const,
  list: (filters?: TransactionFilters) => ['transactions', filters] as const,
};

/** React Query hook backed by the GetTransactions use-case. */
export function useTransactions(filters?: TransactionFilters) {
  const { getTransactionsUseCase } = getContainer();

  return useQuery<Transaction[]>({
    queryKey: transactionKeys.list(filters),
    queryFn: async () => {
      const result = await getTransactionsUseCase.execute(filters);
      if (result.isErr()) {
        throw mapFailureToError(result.error);
      }
      return result.value;
    },
    staleTime: 5 * 60 * 1000,
  });
}
