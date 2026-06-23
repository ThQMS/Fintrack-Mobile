import { CurrencyCode } from '../../core/types/common';

/**
 * Money is stored as integer cents to avoid floating-point rounding errors.
 * These helpers convert between cents and the major unit / formatted string.
 */

export const toCents = (amount: number): number => Math.round(amount * 100);

export const fromCents = (cents: number): number => cents / 100;

export const formatMoney = (
  cents: number,
  currency: CurrencyCode | string = 'BRL',
  locale = 'pt-BR',
): string =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: String(currency),
  }).format(fromCents(cents));

export const addCents = (a: number, b: number): number => a + b;

export const negateCents = (cents: number): number => -cents;
