import { Result, ok, err } from '../../../../core/error/result';
import {
  ValidationFailure,
  validationFailure,
} from '../../../../core/error/failures';
import { CurrencyCode, toCurrencyCode } from '../../../../core/types/common';

/** Supported ISO 4217 currencies. */
export const SUPPORTED_CURRENCIES = ['BRL', 'USD', 'EUR'] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export class Currency {
  private constructor(public readonly code: CurrencyCode) {}

  static create(raw: string): Result<Currency, ValidationFailure> {
    const code = raw.toUpperCase() as SupportedCurrency;
    if (!SUPPORTED_CURRENCIES.includes(code)) {
      return err(
        validationFailure({ currency: [`Unsupported currency: ${raw}`] }),
      );
    }
    return ok(new Currency(toCurrencyCode(code)));
  }

  toString(): string {
    return this.code;
  }
}
