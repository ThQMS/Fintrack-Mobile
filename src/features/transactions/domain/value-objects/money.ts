import { Result, ok, err } from '../../../../core/error/result';
import {
  InsufficientFundsFailure,
  insufficientFundsFailure,
} from '../../../../core/error/failures';

// Sempre em centavos — sem float para valor monetário
export class Money {
  private constructor(private readonly cents: number, allowNegative = false) {
    if (!Number.isInteger(cents))
      throw new Error('Money must be integer cents');
    if (!allowNegative && cents < 0)
      throw new Error('Money cannot be negative');
  }

  static ofCents(cents: number): Money {
    return new Money(cents);
  }
  static ofReais(reais: string): Money {
    // parse "R$ 1.234,56" → 123456
    const clean = reais.replace(/[R$\s.]/g, '').replace(',', '.');
    return new Money(Math.round(parseFloat(clean) * 100));
  }
  static zero(): Money {
    return new Money(0);
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents, true);
  }
  subtract(other: Money): Result<Money, InsufficientFundsFailure> {
    if (this.cents < other.cents) {
      return err(insufficientFundsFailure(this.cents, other.cents));
    }
    return ok(new Money(this.cents - other.cents));
  }
  multiply(factor: number): Money {
    return new Money(Math.round(this.cents * factor), true);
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
  equals(other: Money): boolean {
    return this.cents === other.cents;
  }
  isGreaterThan(other: Money): boolean {
    return this.cents > other.cents;
  }
}
