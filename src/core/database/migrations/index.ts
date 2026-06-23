import { migration001Initial } from './001_initial';

/**
 * Ordered list of migrations. Index + 1 === target schema version.
 * Append new migrations to the end — never edit a released one.
 */
export const MIGRATIONS: readonly string[] = [migration001Initial];
