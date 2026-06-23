import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import { AuthUserDto } from '../models/auth-user.model';

const USER_KEY = '@financetracker/auth-user';
const REFRESH_SERVICE = 'com.financetracker.refresh';

/**
 * Local persistence for auth.
 * The access token is stored in the DEFAULT Keychain service so the api-client
 * request interceptor (`Keychain.getGenericPassword()`) finds it as `password`.
 * The refresh token lives in a separate service; the user profile in AsyncStorage.
 */
export class AuthLocalDataSource {
  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Keychain.setGenericPassword('access', accessToken);
    await Keychain.setGenericPassword('refresh', refreshToken, {
      service: REFRESH_SERVICE,
    });
  }

  async getAccessToken(): Promise<string | null> {
    const creds = await Keychain.getGenericPassword();
    return creds ? creds.password : null;
  }

  async getRefreshToken(): Promise<string | null> {
    const creds = await Keychain.getGenericPassword({
      service: REFRESH_SERVICE,
    });
    return creds ? creds.password : null;
  }

  async saveUser(user: AuthUserDto): Promise<void> {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  async getUser(): Promise<AuthUserDto | null> {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUserDto) : null;
  }

  async clear(): Promise<void> {
    await Keychain.resetGenericPassword();
    await Keychain.resetGenericPassword({ service: REFRESH_SERVICE });
    await AsyncStorage.removeItem(USER_KEY);
  }
}
