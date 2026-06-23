import { AxiosInstance } from 'axios';
import { Result } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { handleResponse } from '../../../../core/network/api-client';
import { AuthSessionDto, AuthUserDto } from '../models/auth-user.model';
import {
  LoginParams,
  RegisterParams,
} from '../../domain/repositories/auth-repository.interface';

/** Auth endpoints. Returns typed Results (the interceptor never throws). */
export class AuthRemoteDataSource {
  constructor(private readonly client: AxiosInstance) {}

  async login(params: LoginParams): Promise<Result<AuthSessionDto, Failure>> {
    const res = await this.client.post('/auth/login', params);
    return handleResponse<AuthSessionDto>(res);
  }

  async register(
    params: RegisterParams,
  ): Promise<Result<AuthSessionDto, Failure>> {
    const res = await this.client.post('/auth/register', params);
    return handleResponse<AuthSessionDto>(res);
  }

  async me(): Promise<Result<AuthUserDto, Failure>> {
    const res = await this.client.get('/auth/me');
    return handleResponse<AuthUserDto>(res);
  }

  async logout(): Promise<Result<void, Failure>> {
    const res = await this.client.post('/auth/logout');
    return handleResponse<void>(res);
  }
}
