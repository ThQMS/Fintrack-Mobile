import { AppAsyncResult, err } from '../../../../core/error/result';
import { validationFailure } from '../../../../core/error/failures';
import { AuthSession } from '../entities/auth-user';
import { AuthRepository } from '../repositories/auth-repository.interface';
import { Email } from '../value-objects/email';
import { Password } from '../value-objects/password';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export class RegisterUseCase {
  constructor(private readonly repository: AuthRepository) {}

  async execute(input: RegisterInput): AppAsyncResult<AuthSession> {
    const name = input.name.trim();
    if (name.length < 2) {
      return err(validationFailure({ name: ['Name is too short'] }));
    }
    const email = Email.create(input.email);
    if (email.isErr()) {
      return err(email.error);
    }
    const password = Password.create(input.password);
    if (password.isErr()) {
      return err(password.error);
    }
    return this.repository.register({
      name,
      email: email.value.value,
      password: password.value.value,
    });
  }
}
