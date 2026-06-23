import { Transaction } from '../../domain/entities/transaction';
import { TransactionType } from '../../domain/value-objects/transaction-type';
import { Money } from '../../domain/value-objects/money';

/** Remote wire format (snake_case JSON from the API). */
export interface TransactionDto {
  id: string;
  account_id: string;
  category_id: string | null;
  type: string;
  amount_cents: number;
  description: string;
  occurred_at: string;
  notes: string | null;
  is_recurring: boolean;
  recurring_interval: 'monthly' | 'weekly' | 'yearly' | null;
  created_at: string;
}

/** Row shape stored in / read from the local SQLite `transactions` table. */
export interface TransactionRow {
  id: string;
  account_id: string;
  category_id: string | null;
  type: string;
  amount_cents: number;
  description: string;
  occurred_at: string;
  notes: string | null;
  is_recurring: number;
  recurring_interval: string | null;
  created_at: string;
  updated_at: string;
  sync_status: string;
}

const interval = (v: string | null): Transaction['recurringInterval'] =>
  v === 'monthly' || v === 'weekly' || v === 'yearly' ? v : undefined;

export const TransactionModel = {
  /** Domain entity -> persistable SQLite row. */
  fromDomain(tx: Transaction, syncStatus = 'pending'): TransactionRow {
    return {
      id: tx.id,
      account_id: tx.accountId,
      category_id: tx.categoryId || null,
      type: tx.type,
      amount_cents: tx.amount.toCents(),
      description: tx.description,
      occurred_at: tx.date.toISOString(),
      notes: tx.notes ?? null,
      is_recurring: tx.isRecurring ? 1 : 0,
      recurring_interval: tx.recurringInterval ?? null,
      created_at: tx.createdAt.toISOString(),
      updated_at: new Date().toISOString(),
      sync_status: syncStatus,
    };
  },

  /** SQLite row -> domain entity. */
  toDomain(row: TransactionRow): Transaction {
    return {
      id: row.id,
      accountId: row.account_id,
      categoryId: row.category_id ?? '',
      type: row.type as TransactionType,
      amount: Money.ofCents(row.amount_cents),
      description: row.description,
      date: new Date(row.occurred_at),
      notes: row.notes ?? undefined,
      isRecurring: row.is_recurring === 1,
      recurringInterval: interval(row.recurring_interval),
      createdAt: new Date(row.created_at),
    };
  },

  /** Remote DTO -> domain entity. */
  fromDto(dto: TransactionDto): Transaction {
    return {
      id: dto.id,
      accountId: dto.account_id,
      categoryId: dto.category_id ?? '',
      type: dto.type as TransactionType,
      amount: Money.ofCents(dto.amount_cents),
      description: dto.description,
      date: new Date(dto.occurred_at),
      notes: dto.notes ?? undefined,
      isRecurring: dto.is_recurring,
      recurringInterval: interval(dto.recurring_interval),
      createdAt: new Date(dto.created_at),
    };
  },

  /** Domain entity -> remote request payload. */
  toPayload(tx: Transaction): Record<string, unknown> {
    return {
      id: tx.id,
      account_id: tx.accountId,
      category_id: tx.categoryId || null,
      type: tx.type,
      amount_cents: tx.amount.toCents(),
      description: tx.description,
      occurred_at: tx.date.toISOString(),
      notes: tx.notes ?? null,
      is_recurring: tx.isRecurring,
      recurring_interval: tx.recurringInterval ?? null,
    };
  },
} as const;
