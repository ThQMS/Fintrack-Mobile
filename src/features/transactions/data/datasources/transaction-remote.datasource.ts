import { AxiosInstance } from 'axios';
import { Result } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { handleResponse } from '../../../../core/network/api-client';
import { Transaction } from '../../domain/entities/transaction';
import { TransactionFilters } from '../../domain/repositories/transaction-repository.interface';
import { TransactionDto, TransactionModel } from '../models/transaction.model';

/**
 * Talks to the backend. The axios error interceptor never throws, so every
 * call resolves with a response that `handleResponse` turns into a Result.
 */
export class TransactionRemoteDataSource {
  constructor(private readonly client: AxiosInstance) {}

  async findAll(
    filters?: TransactionFilters,
  ): Promise<Result<Transaction[], Failure>> {
    const res = await this.client.get('/transactions', {
      params: {
        account_id: filters?.accountId,
        category_id: filters?.categoryId,
        type: filters?.type,
        date_from: filters?.dateFrom?.toISOString(),
        date_to: filters?.dateTo?.toISOString(),
        search: filters?.search,
      },
    });
    return handleResponse<TransactionDto[]>(res).map(dtos =>
      dtos.map(TransactionModel.fromDto),
    );
  }

  async findById(id: string): Promise<Result<Transaction, Failure>> {
    const res = await this.client.get(`/transactions/${id}`);
    return handleResponse<TransactionDto>(res).map(TransactionModel.fromDto);
  }

  async create(
    transaction: Transaction,
  ): Promise<Result<Transaction, Failure>> {
    const res = await this.client.post(
      '/transactions',
      TransactionModel.toPayload(transaction),
    );
    return handleResponse<TransactionDto>(res).map(TransactionModel.fromDto);
  }

  async update(
    id: string,
    updates: Partial<Transaction>,
  ): Promise<Result<Transaction, Failure>> {
    const payload = updates.amount
      ? {
          ...updates,
          amount_cents: updates.amount.toCents(),
          amount: undefined,
        }
      : updates;
    const res = await this.client.patch(`/transactions/${id}`, payload);
    return handleResponse<TransactionDto>(res).map(TransactionModel.fromDto);
  }

  async delete(id: string): Promise<Result<void, Failure>> {
    const res = await this.client.delete(`/transactions/${id}`);
    return handleResponse<void>(res);
  }
}
