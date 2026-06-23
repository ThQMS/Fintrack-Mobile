import { Result, ok } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { NetworkStatus } from '../../../../core/network/network-status';
import { Transaction } from '../../domain/entities/transaction';
import {
  TransactionRepository,
  TransactionFilters,
} from '../../domain/repositories/transaction-repository.interface';
import { TransactionRemoteDataSource } from '../datasources/transaction-remote.datasource';
import { TransactionLocalDataSource } from '../datasources/transaction-local.datasource';
import { TransactionModel } from '../models/transaction.model';

/**
 * Offline-first repository: reads sync from remote into the local cache when
 * online and fall back to the cache otherwise; writes are optimistic and
 * queued for sync when the request fails.
 */
export class TransactionRepositoryImpl implements TransactionRepository {
  constructor(
    private readonly remote: TransactionRemoteDataSource,
    private readonly local: TransactionLocalDataSource,
    private readonly network: NetworkStatus,
  ) {}

  async findAll(
    filters?: TransactionFilters,
  ): Promise<Result<Transaction[], Failure>> {
    if (await this.network.isConnected()) {
      const result = await this.remote.findAll(filters);
      if (result.isOk()) {
        await this.local.upsertAll(
          result.value.map(tx => TransactionModel.fromDomain(tx, 'synced')),
        );
        return result;
      }
      // fallback para cache se API falhar
    }
    return this.local.findAll(filters);
  }

  async findById(id: string): Promise<Result<Transaction, Failure>> {
    if (await this.network.isConnected()) {
      const result = await this.remote.findById(id);
      if (result.isOk()) {
        await this.local.upsert(
          TransactionModel.fromDomain(result.value, 'synced'),
        );
        return result;
      }
    }
    return this.local.findById(id);
  }

  async create(
    transaction: Transaction,
  ): Promise<Result<Transaction, Failure>> {
    // salva localmente primeiro (optimistic)
    await this.local.insert(
      TransactionModel.fromDomain(transaction, 'pending'),
    );

    if (await this.network.isConnected()) {
      const result = await this.remote.create(transaction);
      if (result.isErr()) {
        await this.local.markPendingSync(transaction.id);
        return ok(transaction); // retorna o local mesmo assim
      }
      await this.local.upsert(
        TransactionModel.fromDomain(result.value, 'synced'),
      );
      return result;
    }

    await this.local.markPendingSync(transaction.id);
    return ok(transaction);
  }

  async update(
    id: string,
    updates: Partial<Transaction>,
  ): Promise<Result<Transaction, Failure>> {
    if (await this.network.isConnected()) {
      const result = await this.remote.update(id, updates);
      if (result.isOk()) {
        await this.local.upsert(
          TransactionModel.fromDomain(result.value, 'synced'),
        );
      }
      return result;
    }
    // offline: apply to the local copy and queue for sync
    const current = await this.local.findById(id);
    if (current.isErr()) {
      return current;
    }
    const merged: Transaction = { ...current.value, ...updates };
    await this.local.update(id, TransactionModel.fromDomain(merged, 'pending'));
    return ok(merged);
  }

  async delete(id: string): Promise<Result<void, Failure>> {
    await this.local.delete(id);
    if (await this.network.isConnected()) {
      return this.remote.delete(id);
    }
    return ok(undefined);
  }
}
