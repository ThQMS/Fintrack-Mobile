import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getContainer } from '../../../../core/di/container';
import { Transaction } from '../../domain/entities/transaction';
import { CreateTransactionParams } from '../../domain/use-cases/create-transaction.use-case';
import { mapFailureToError } from '../../../../shared/utils/failure.utils';

/** Mutation hook backed by the CreateTransaction use-case. */
export function useCreateTransaction() {
  const queryClient = useQueryClient();
  const { createTransactionUseCase } = getContainer();

  return useMutation<Transaction, Error, CreateTransactionParams>({
    mutationFn: async (params: CreateTransactionParams) => {
      const result = await createTransactionUseCase.execute(params);
      if (result.isErr()) {
        throw mapFailureToError(result.error);
      }
      return result.value;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['transactions'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
