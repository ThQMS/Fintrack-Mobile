export type Result<T, E> = Ok<T> | Err<E>;

export class Ok<T> {
  readonly _tag = 'Ok' as const;
  constructor(public readonly value: T) {}
  isOk(): this is Ok<T> {
    return true;
  }
  isErr(): this is Err<never> {
    return false;
  }
  map<U>(fn: (value: T) => U): Result<U, never> {
    return new Ok(fn(this.value));
  }
  mapErr<F>(_fn: (e: never) => F): Result<T, F> {
    return this;
  }
  unwrapOr(_default: T): T {
    return this.value;
  }
}

export class Err<E> {
  readonly _tag = 'Err' as const;
  constructor(public readonly error: E) {}
  isOk(): this is Ok<never> {
    return false;
  }
  isErr(): this is Err<E> {
    return true;
  }
  map<U>(_fn: (value: never) => U): Result<U, E> {
    return this;
  }
  mapErr<F>(fn: (e: E) => F): Result<never, F> {
    return new Err(fn(this.error));
  }
  unwrapOr<T>(defaultValue: T): T {
    return defaultValue;
  }
}

export const ok = <T>(value: T): Ok<T> => new Ok(value);
export const err = <E>(error: E): Err<E> => new Err(error);

// --- Async helpers (still no third-party dependency) ---
// The repositories do async I/O, so they return `Promise<Result<…>>`.
import type { Failure } from './failures';

/** Synchronous result whose error channel is always a domain `Failure`. */
export type AppResult<T> = Result<T, Failure>;

/** Asynchronous result whose error channel is always a domain `Failure`. */
export type AppAsyncResult<T> = Promise<Result<T, Failure>>;

/** Runs a throwing async fn, mapping any thrown value into a `Failure`. */
export const tryCatchAsync = async <T>(
  fn: () => Promise<T>,
  onError: (e: unknown) => Failure,
): AppAsyncResult<T> => {
  try {
    return ok(await fn());
  } catch (e) {
    return err(onError(e));
  }
};
