import { z } from 'zod';
import { Result, ok, err } from '../../../../core/error/result';
import {
  ValidationFailure,
  validationFailure,
} from '../../../../core/error/failures';

const schema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[a-z]/, 'Password must contain a lowercase letter')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter')
  .regex(/[0-9]/, 'Password must contain a digit');

/** Validated password value object. The raw value never leaves the object. */
export class Password {
  private constructor(public readonly value: string) {}

  static create(raw: string): Result<Password, ValidationFailure> {
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      return err(
        validationFailure({
          password: parsed.error.issues.map(i => i.message),
        }),
      );
    }
    return ok(new Password(parsed.data));
  }
}
