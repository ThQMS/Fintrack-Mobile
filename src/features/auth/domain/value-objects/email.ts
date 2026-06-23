import { z } from 'zod';
import { Result, ok, err } from '../../../../core/error/result';
import {
  ValidationFailure,
  validationFailure,
} from '../../../../core/error/failures';

const schema = z.string().trim().toLowerCase().email();

/** Validated e-mail address value object. */
export class Email {
  private constructor(public readonly value: string) {}

  static create(raw: string): Result<Email, ValidationFailure> {
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      return err(validationFailure({ email: ['Invalid e-mail address'] }));
    }
    return ok(new Email(parsed.data));
  }

  toString(): string {
    return this.value;
  }
}
