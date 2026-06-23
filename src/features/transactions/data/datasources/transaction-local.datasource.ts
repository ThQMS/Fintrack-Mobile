import type { DB } from '@op-engineering/op-sqlite';
import { Result, ok, err } from '../../../../core/error/result';
import {
  Failure,
  cacheFailure,
  notFoundFailure,
} from '../../../../core/error/failures';
import { Transaction } from '../../domain/entities/transaction';
import { TransactionFilters } from '../../domain/repositories/transaction-repository.interface';
import { TransactionModel, TransactionRow } from '../models/transaction.model';

const COLUMNS =
  'id, account_id, category_id, type, amount_cents, description, occurred_at, ' +
  'notes, is_recurring, recurring_interval, created_at, updated_at, sync_status';

const UPSERT_SQL = `
INSERT INTO transactions (${COLUMNS})
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT(id) DO UPDATE SET
  account_id = excluded.account_id,
  category_id = excluded.category_id,
  type = excluded.type,
  amount_cents = excluded.amount_cents,
  description = excluded.description,
  occurred_at = excluded.occurred_at,
  notes = excluded.notes,
  is_recurring = excluded.is_recurring,
  recurring_interval = excluded.recurring_interval,
  updated_at = excluded.updated_at,
  sync_status = excluded.sync_status;`;

const params = (row: TransactionRow): (string | number | null)[] => [
  row.id,
  row.account_id,
  row.category_id,
  row.type,
  row.amount_cents,
  row.description,
  row.occurred_at,
  row.notes,
  row.is_recurring,
  row.recurring_interval,
  row.created_at,
  row.updated_at,
  row.sync_status,
];

/** SQLite-backed local cache + offline write queue. */
export class TransactionLocalDataSource {
  constructor(private readonly db: DB) {}

  async findAll(
    filters?: TransactionFilters,
  ): Promise<Result<Transaction[], Failure>> {
    try {
      const where: string[] = [];
      const args: (string | number)[] = [];
      if (filters?.accountId) {
        where.push('account_id = ?');
        args.push(filters.accountId);
      }
      if (filters?.categoryId) {
        where.push('category_id = ?');
        args.push(filters.categoryId);
      }
      if (filters?.type) {
        where.push('type = ?');
        args.push(filters.type);
      }
      if (filters?.dateFrom) {
        where.push('occurred_at >= ?');
        args.push(filters.dateFrom.toISOString());
      }
      if (filters?.dateTo) {
        where.push('occurred_at <= ?');
        args.push(filters.dateTo.toISOString());
      }
      if (filters?.search) {
        where.push('description LIKE ?');
        args.push(`%${filters.search}%`);
      }
      const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
      const result = await this.db.execute(
        `SELECT ${COLUMNS} FROM transactions ${clause} ORDER BY occurred_at DESC;`,
        args,
      );
      const rows = (result.rows ?? []) as unknown as TransactionRow[];
      return ok(rows.map(TransactionModel.toDomain));
    } catch (e) {
      return err(cacheFailure(String(e)));
    }
  }

  async findById(id: string): Promise<Result<Transaction, Failure>> {
    try {
      const result = await this.db.execute(
        `SELECT ${COLUMNS} FROM transactions WHERE id = ? LIMIT 1;`,
        [id],
      );
      const rows = (result.rows ?? []) as unknown as TransactionRow[];
      if (rows.length === 0) {
        return err(notFoundFailure(`Transaction ${id} not found`));
      }
      return ok(TransactionModel.toDomain(rows[0]));
    } catch (e) {
      return err(cacheFailure(String(e)));
    }
  }

  async insert(row: TransactionRow): Promise<void> {
    await this.db.execute(UPSERT_SQL, params(row));
  }

  async upsert(row: TransactionRow): Promise<void> {
    await this.db.execute(UPSERT_SQL, params(row));
  }

  /** Atomic bulk upsert (single SQL transaction). */
  async upsertAll(rows: TransactionRow[]): Promise<void> {
    if (rows.length === 0) {
      return;
    }
    await this.db.execute('BEGIN;');
    try {
      for (const row of rows) {
        await this.db.execute(UPSERT_SQL, params(row));
      }
      await this.db.execute('COMMIT;');
    } catch (e) {
      await this.db.execute('ROLLBACK;');
      throw e;
    }
  }

  async update(id: string, row: TransactionRow): Promise<void> {
    await this.db.execute(UPSERT_SQL, params({ ...row, id }));
  }

  async delete(id: string): Promise<void> {
    await this.db.execute('DELETE FROM transactions WHERE id = ?;', [id]);
  }

  async markPendingSync(id: string): Promise<void> {
    await this.db.execute(
      "UPDATE transactions SET sync_status = 'pending' WHERE id = ?;",
      [id],
    );
  }

  async getPending(): Promise<Transaction[]> {
    const result = await this.db.execute(
      `SELECT ${COLUMNS} FROM transactions WHERE sync_status = 'pending';`,
    );
    const rows = (result.rows ?? []) as unknown as TransactionRow[];
    return rows.map(TransactionModel.toDomain);
  }
}
