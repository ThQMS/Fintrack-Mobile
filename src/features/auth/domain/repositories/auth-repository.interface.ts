import { AppAsyncResult } from '../../../../core/error/result';
import { AuthSession, AuthUser } from '../entities/auth-user';

export interface LoginParams {
  email: string;
  password: string;
}

export interface RegisterParams {
  name: string;
  email: string;
  password: string;
}

/** Contract the domain depends on; implemented in the data layer. */
export interface AuthRepository {
  login(params: LoginParams): AppAsyncResult<AuthSession>;
  register(params: RegisterParams): AppAsyncResult<AuthSession>;
  logout(): AppAsyncResult<void>;
  /** Restore a previously persisted session, if any. */
  getCurrentUser(): AppAsyncResult<AuthUser | null>;
}
