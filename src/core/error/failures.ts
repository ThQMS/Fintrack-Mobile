export type Failure =
  | NetworkFailure
  | ServerFailure
  | AuthFailure
  | NotFoundFailure
  | ValidationFailure
  | CacheFailure
  | InsufficientFundsFailure;

export type NetworkFailure = {
  readonly _tag: 'NetworkFailure';
  message: string;
};
export type ServerFailure = {
  readonly _tag: 'ServerFailure';
  message: string;
  statusCode: number;
};
export type AuthFailure = { readonly _tag: 'AuthFailure'; message: string };
export type NotFoundFailure = {
  readonly _tag: 'NotFoundFailure';
  message: string;
};
export type ValidationFailure = {
  readonly _tag: 'ValidationFailure';
  errors: Record<string, string[]>;
};
export type CacheFailure = { readonly _tag: 'CacheFailure'; message: string };
export type InsufficientFundsFailure = {
  readonly _tag: 'InsufficientFundsFailure';
  available: number;
  requested: number;
};

// Factory functions
export const networkFailure = (
  message = 'No internet connection',
): NetworkFailure => ({ _tag: 'NetworkFailure', message });

export const serverFailure = (
  message: string,
  statusCode: number,
): ServerFailure => ({ _tag: 'ServerFailure', message, statusCode });

export const authFailure = (
  message = 'Authentication failed',
): AuthFailure => ({ _tag: 'AuthFailure', message });

export const notFoundFailure = (
  message = 'Resource not found',
): NotFoundFailure => ({ _tag: 'NotFoundFailure', message });

export const validationFailure = (
  errors: Record<string, string[]>,
): ValidationFailure => ({ _tag: 'ValidationFailure', errors });

export const cacheFailure = (
  message = 'Local storage error',
): CacheFailure => ({ _tag: 'CacheFailure', message });

export const insufficientFundsFailure = (
  available: number,
  requested: number,
): InsufficientFundsFailure => ({
  _tag: 'InsufficientFundsFailure',
  available,
  requested,
});
