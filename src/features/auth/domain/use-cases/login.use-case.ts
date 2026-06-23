import { AppAsyncResult, err } from '../../../../core/error/result';
import { AuthSession } from '../entities/auth-user';
import { AuthRepository } from '../repositories/auth-repository.interface';
import { Email } from '../value-objects/email';
import { Password } from '../value-objects/password';

export interface LoginInput {
  email: string;
  password: string;
}

/** Validates credentials as value objects, then delegates to the repository. */
export class LoginUseCase {
  constructor(private readonly repository: AuthRepository) {}

  async execute(input: LoginInput): AppAsyncResult<AuthSession> {
    const email = Email.create(input.email);
    if (email.isErr()) {
      return err(email.error);
    }
    const password = Password.create(input.password);
    if (password.isErr()) {
      return err(password.error);
    }
    return this.repository.login({
      email: email.value.value,
      password: password.value.value,
    });
  }
}
