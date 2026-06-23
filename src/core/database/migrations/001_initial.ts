/** v1 — initial schema. */
export const migration001Initial = `
CREATE TABLE IF NOT EXISTS accounts (
  id            TEXT PRIMARY KEY NOT NULL,
  name          TEXT NOT NULL,
  currency      TEXT NOT NULL,
  balance_cents INTEGER NOT NULL DEFAULT 0,
  updated_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  id    TEXT PRIMARY KEY NOT NULL,
  name  TEXT NOT NULL,
  icon  TEXT,
  color TEXT,
  type  TEXT NOT NULL CHECK (type IN ('income', 'expense', 'transfer'))
);

CREATE TABLE IF NOT EXISTS transactions (
  id                 TEXT PRIMARY KEY NOT NULL,
  account_id         TEXT NOT NULL,
  category_id        TEXT,
  type               TEXT NOT NULL CHECK (type IN ('income', 'expense', 'transfer')),
  amount_cents       INTEGER NOT NULL,
  description        TEXT NOT NULL DEFAULT '',
  occurred_at        TEXT NOT NULL,
  notes              TEXT,
  is_recurring       INTEGER NOT NULL DEFAULT 0,
  recurring_interval TEXT,
  created_at         TEXT NOT NULL,
  updated_at         TEXT NOT NULL,
  sync_status        TEXT NOT NULL DEFAULT 'synced'
                     CHECK (sync_status IN ('synced', 'pending', 'failed')),
  FOREIGN KEY (account_id)  REFERENCES accounts (id),
  FOREIGN KEY (category_id) REFERENCES categories (id)
);

CREATE INDEX IF NOT EXISTS idx_tx_account     ON transactions (account_id);
CREATE INDEX IF NOT EXISTS idx_tx_occurred_at ON transactions (occurred_at);
CREATE INDEX IF NOT EXISTS idx_tx_category    ON transactions (category_id);
CREATE INDEX IF NOT EXISTS idx_tx_sync        ON transactions (sync_status);
`;
