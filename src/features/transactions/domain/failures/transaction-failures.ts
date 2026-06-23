import {
  ValidationFailure,
  CacheFailure,
  validationFailure,
  cacheFailure,
} from '../../../../core/error/failures';

/** Amount was zero or negative when creating a transaction. */
export const invalidAmount = (): ValidationFailure =>
  validationFailure({
    amount: ['Transaction amount must be greater than zero'],
  });

/** Referenced category does not exist. */
export const categoryNotFound = (): ValidationFailure =>
  validationFailure({ categoryId: ['Selected category was not found'] });

/** Local write failed and could not be queued for sync. */
export const transactionPersistFailed = (): CacheFailure =>
  cacheFailure('Could not save the transaction locally');
