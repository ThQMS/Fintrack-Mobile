// Entity pura — sem React, sem axios, sem AsyncStorage
export type TransactionType = 'income' | 'expense' | 'transfer';

export const TRANSACTION_TYPES: readonly TransactionType[] = [
  'income',
  'expense',
  'transfer',
];

export const isIncome = (type: TransactionType): boolean => type === 'income';

/** Signed multiplier used when aggregating cash flow (transfers are neutral). */
export const signOf = (type: TransactionType): 1 | -1 | 0 =>
  type === 'income' ? 1 : type === 'expense' ? -1 : 0;
