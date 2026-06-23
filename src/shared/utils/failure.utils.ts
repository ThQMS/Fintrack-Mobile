import { Failure } from '../../core/error/failures';

/** Maps a domain `Failure` to a user-facing message. */
export const failureMessage = (failure: Failure): string => {
  switch (failure._tag) {
    case 'NetworkFailure':
      return failure.message;
    case 'ServerFailure':
      return failure.message;
    case 'AuthFailure':
      return failure.message;
    case 'NotFoundFailure':
      return failure.message;
    case 'CacheFailure':
      return failure.message;
    case 'ValidationFailure':
      return Object.values(failure.errors).flat().join('\n');
    case 'InsufficientFundsFailure':
      return 'Insufficient funds for this operation';
  }
};

/** React Query expects thrown Error instances, not domain Failure objects. */
export const mapFailureToError = (failure: Failure): Error =>
  new Error(failureMessage(failure));
