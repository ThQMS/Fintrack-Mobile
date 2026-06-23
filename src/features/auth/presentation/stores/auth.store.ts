import { create } from 'zustand';
import * as Keychain from 'react-native-keychain';
import { Failure } from '../../../../core/error/failures';
import { Result } from '../../../../core/error/result';
import { getContainer } from '../../../../core/di/container';
import { AuthUser } from '../../domain/entities/auth-user';
import {
  LoginParams,
  RegisterParams,
} from '../../domain/repositories/auth-repository.interface';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'error';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  status: AuthStatus;
  error: Failure | null;

  login: (params: LoginParams) => Promise<Result<AuthUser, Failure>>;
  register: (params: RegisterParams) => Promise<Result<AuthUser, Failure>>;
  logout: () => Promise<void>;
  /** Restore a persisted session on app start. */
  bootstrap: () => Promise<void>;
}

type AuthSetState = (state: Partial<AuthState>) => void;

export const useAuthStore = create<AuthState>((set: AuthSetState) => ({
  user: null,
  isAuthenticated: false,
  status: 'idle',
  error: null,

  login: async (params: LoginParams) => {
    set({ status: 'loading', error: null });
    const { loginUseCase } = getContainer();
    const result = await loginUseCase.execute(params);
    if (result.isErr()) {
      set({ status: 'error', error: result.error, isAuthenticated: false });
      return result;
    }

    return result.map(session => {
      set({
        user: session.user,
        isAuthenticated: true,
        status: 'authenticated',
        error: null,
      });
      return session.user;
    });
  },

  register: async (params: RegisterParams) => {
    set({ status: 'loading', error: null });
    const result = await getContainer().registerUseCase.execute(params);
    if (result.isErr()) {
      set({ status: 'error', error: result.error, isAuthenticated: false });
      return result;
    }

    return result.map(session => {
      set({
        user: session.user,
        isAuthenticated: true,
        status: 'authenticated',
        error: null,
      });
      return session.user;
    });
  },

  logout: async () => {
    await Keychain.resetGenericPassword();
    set({
      user: null,
      isAuthenticated: false,
      status: 'idle',
      error: null,
    });
  },

  bootstrap: async () => {
    const result = await getContainer().authRepository.getCurrentUser();
    if (result.isOk() && result.value) {
      set({
        user: result.value,
        isAuthenticated: true,
        status: 'authenticated',
      });
    }
  },
}));
