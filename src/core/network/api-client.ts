import axios, {
  type AxiosInstance,
  type AxiosError,
  type AxiosResponse,
} from 'axios';
import * as Keychain from 'react-native-keychain';
import { Result, ok, err } from '../error/result';
import {
  Failure,
  authFailure,
  notFoundFailure,
  validationFailure,
  networkFailure,
  serverFailure,
} from '../error/failures';

export function createApiClient(baseURL: string): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 15_000,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  });

  // Auth interceptor
  client.interceptors.request.use(async config => {
    const token = await Keychain.getGenericPassword();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token.password}`);
    }
    return config;
  });

  // Error interceptor — mapeia para Failure sem throw
  client.interceptors.response.use(
    response => response,
    (error: AxiosError) =>
      // Não lança — o DataSource trata o retorno
      Promise.resolve(
        error.response ??
          ({ status: 0, data: { message: 'Network error' } } as AxiosResponse),
      ),
  );

  return client;
}

// Helper para converter response em Result
export function handleResponse<T>(response: {
  status: number;
  data: unknown;
}): Result<T, Failure> {
  if (response.status >= 200 && response.status < 300) {
    return ok(response.data as T);
  }
  if (response.status === 401) return err(authFailure('Unauthorized'));
  if (response.status === 404) return err(notFoundFailure('Not found'));
  if (response.status === 422) {
    const data = response.data as { errors?: Record<string, string[]> };
    return err(validationFailure(data.errors ?? {}));
  }
  if (response.status === 0) return err(networkFailure());
  return err(serverFailure('Server error', response.status));
}
