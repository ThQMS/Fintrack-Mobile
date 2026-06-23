/**
 * Branded primitive types shared across the whole app.
 * Branding prevents accidentally mixing a raw string with a domain id.
 */

export type Brand<T, B extends string> = T & { readonly __brand: B };

export type UUID = Brand<string, 'UUID'>;
export type ISODate = Brand<string, 'ISODate'>;

export const toUUID = (value: string): UUID => value as UUID;

export const toISODate = (value: string | Date): ISODate =>
  (value instanceof Date ? value.toISOString() : value) as ISODate;

/** Currency ISO 4217 code, e.g. "BRL", "USD". */
export type CurrencyCode = Brand<string, 'CurrencyCode'>;

export const toCurrencyCode = (value: string): CurrencyCode =>
  value.toUpperCase() as CurrencyCode;
