/**
 * Minimal `crypto.randomUUID` polyfill for Hermes / React Native.
 * Generates an RFC-4122 v4 UUID. Not cryptographically strong — swap for
 * `react-native-get-random-values` + a real UUID lib if you need that.
 */
declare global {
  // Provided at runtime by this polyfill (and natively on newer Hermes).
  // eslint-disable-next-line no-var
  var crypto: { randomUUID(): string };
}

const g = globalThis as { crypto?: { randomUUID?: () => string } };

if (!g.crypto) {
  g.crypto = {};
}

if (typeof g.crypto.randomUUID !== 'function') {
  g.crypto.randomUUID = (): string =>
    '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => {
      const n = Number(c);
      return (n ^ (Math.floor(Math.random() * 256) & (15 >> (n / 4)))).toString(
        16,
      );
    });
}

export {};
