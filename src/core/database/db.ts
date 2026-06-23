import { open, type DB } from '@op-engineering/op-sqlite';
import { DB_NAME } from './schema';
import { MIGRATIONS } from './migrations';

let instance: DB | null = null;

/** Opens (once) the SQLite database and runs pending migrations synchronously. */
export const getDatabase = (): DB => {
  if (instance) {
    return instance;
  }
  instance = open({ name: DB_NAME });
  runMigrations(instance);
  return instance;
};

const runMigrations = (db: DB): void => {
  db.executeSync('PRAGMA journal_mode = WAL;');
  db.executeSync('PRAGMA foreign_keys = ON;');
  db.executeSync(
    'CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL);',
  );

  const result = db.executeSync('SELECT version FROM schema_version LIMIT 1;');
  const current = (result.rows?.[0]?.version as number | undefined) ?? 0;

  for (let v = current; v < MIGRATIONS.length; v++) {
    db.executeSync(MIGRATIONS[v]);
  }

  if (current < MIGRATIONS.length) {
    db.executeSync('DELETE FROM schema_version;');
    db.executeSync('INSERT INTO schema_version (version) VALUES (?);', [
      MIGRATIONS.length,
    ]);
  }
};

/** Closes the database connection (mainly for tests). */
export const closeDb = (): void => {
  instance?.close();
  instance = null;
};
