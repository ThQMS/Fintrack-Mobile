import { AppAsyncResult, ok, err } from '../../../../core/error/result';
import { cacheFailure } from '../../../../core/error/failures';
import { AuthSession, AuthUser } from '../../domain/entities/auth-user';
import {
  AuthRepository,
  LoginParams,
  RegisterParams,
} from '../../domain/repositories/auth-repository.interface';
import { AuthRemoteDataSource } from '../datasources/auth-remote.datasource';
import { AuthLocalDataSource } from '../datasources/auth-local.datasource';
import { mapSession, mapUser, AuthSessionDto } from '../models/auth-user.model';

export class AuthRepositoryImpl implements AuthRepository {
  constructor(
    private readonly remote: AuthRemoteDataSource,
    private readonly local: AuthLocalDataSource,
  ) {}

  async login(params: LoginParams): AppAsyncResult<AuthSession> {
    const result = await this.remote.login(params);
    if (result.isErr()) {
      return err(result.error);
    }
    return this.persistSession(result.value);
  }

  async register(params: RegisterParams): AppAsyncResult<AuthSession> {
    const result = await this.remote.register(params);
    if (result.isErr()) {
      return err(result.error);
    }
    return this.persistSession(result.value);
  }

  async logout(): AppAsyncResult<void> {
    await this.remote.logout();
    try {
      await this.local.clear();
    } catch (e) {
      return err(cacheFailure(String(e)));
    }
    return ok(undefined);
  }

  async getCurrentUser(): AppAsyncResult<AuthUser | null> {
    try {
      const dto = await this.local.getUser();
      return ok(dto ? mapUser(dto) : null);
    } catch (e) {
      return err(cacheFailure(String(e)));
    }
  }

  private async persistSession(
    dto: AuthSessionDto,
  ): AppAsyncResult<AuthSession> {
    try {
      await this.local.saveTokens(dto.access_token, dto.refresh_token);
      await this.local.saveUser(dto.user);
    } catch (e) {
      return err(cacheFailure(String(e)));
    }
    return ok(mapSession(dto));
  }
}
