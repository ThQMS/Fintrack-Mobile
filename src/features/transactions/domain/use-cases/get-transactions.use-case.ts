import { Result } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { Transaction } from '../entities/transaction';
import {
  TransactionFilters,
  TransactionRepository,
} from '../repositories/transaction-repository.interface';

export class GetTransactionsUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  execute(
    filters: TransactionFilters = {},
  ): Promise<Result<Transaction[], Failure>> {
    return this.repository.findAll(filters);
  }
}
