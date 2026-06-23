import { Result, ok, err } from '../../../../core/error/result';
import {
  InsufficientFundsFailure,
  insufficientFundsFailure,
} from '../../../../core/error/failures';

/**
 * Money — always integer cents, never negative. Mirrors the transactions
 * feature's Money so each feature stays self-contained (no cross-feature import).
 */
export class Money {
  private constructor(private readonly cents: number) {
    if (!Number.isInteger(cents))
      throw new Error('Money must be integer cents');
    if (cents < 0) throw new Error('Money cannot be negative');
  }

  static ofCents(cents: number): Money {
    return new Money(cents);
  }
  static zero(): Money {
    return new Money(0);
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }
  subtract(other: Money): Result<Money, InsufficientFundsFailure> {
    if (this.cents < other.cents) {
      return err(insufficientFundsFailure(this.cents, other.cents));
    }
    return ok(new Money(this.cents - other.cents));
  }
  toCents(): number {
    return this.cents;
  }
  toReais(): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(this.cents / 100);
  }
}
