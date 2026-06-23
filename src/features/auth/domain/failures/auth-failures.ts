import { AuthFailure, authFailure } from '../../../../core/error/failures';

/** Credentials did not match any account. */
export const invalidCredentials = (): AuthFailure =>
  authFailure('E-mail or password is incorrect');

/** Tried to register with an e-mail that already exists. */
export const emailAlreadyInUse = (): AuthFailure =>
  authFailure('This e-mail is already registered');

/** Stored session expired and could not be refreshed. */
export const sessionExpired = (): AuthFailure =>
  authFailure('Your session has expired, please sign in again');
