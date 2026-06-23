import { server } from './__tests__/msw/server';

// --- Native module mocks for the Node test environment ---
// These modules are native (or render through Skia) and have no JS fallback,
// so the full-App render test would crash on import without stubs.

// Gesture Handler ships an official jest setup that mocks its native parts.
import 'react-native-gesture-handler/jestSetup';

// Reanimated ships an official mock for the test environment.
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

// Safe area context official mock (avoids needing native insets).
jest.mock(
  'react-native-safe-area-context',
  () =>
    require('react-native-safe-area-context/jest/mock').default ??
    require('react-native-safe-area-context/jest/mock'),
);

// AsyncStorage: simple in-memory Map-backed mock.
jest.mock('@react-native-async-storage/async-storage', () => {
  const store = new Map<string, string>();
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async (key: string) =>
        store.has(key) ? store.get(key)! : null,
      ),
      setItem: jest.fn(async (key: string, value: string) => {
        store.set(key, value);
      }),
      removeItem: jest.fn(async (key: string) => {
        store.delete(key);
      }),
      multiRemove: jest.fn(async (keys: string[]) => {
        keys.forEach(k => store.delete(k));
      }),
      getAllKeys: jest.fn(async () => Array.from(store.keys())),
      clear: jest.fn(async () => {
        store.clear();
      }),
    },
  };
});

// Keychain: native secure storage with no JS fallback.
jest.mock('react-native-keychain', () => ({
  setGenericPassword: jest.fn(async () => true),
  getGenericPassword: jest.fn(async () => false),
  resetGenericPassword: jest.fn(async () => true),
  ACCESSIBLE: {
    WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'WHEN_UNLOCKED_THIS_DEVICE_ONLY',
  },
  ACCESS_CONTROL: {},
  SECURITY_LEVEL: {},
}));

// op-sqlite: native SQLite binding. Provide an inert in-memory DB handle.
// `rows` is consumed as a plain array (result.rows ?? []), so return [].
jest.mock('@op-engineering/op-sqlite', () => ({
  open: jest.fn(() => ({
    executeSync: jest.fn(() => ({ rows: [] })),
    execute: jest.fn(async () => ({ rows: [] })),
    close: jest.fn(),
  })),
}));

// victory-native renders charts through Skia (native). Stub the primitives so
// modules that import them load; the chart screens are not rendered in tests.
jest.mock('victory-native', () => {
  const React = require('react');
  const stub = (name: string) => {
    const Component = ({ children }: { children?: unknown }) =>
      React.createElement(React.Fragment, null, children);
    Component.displayName = name;
    Component.Chart = Component;
    return Component;
  };
  return {
    CartesianChart: stub('CartesianChart'),
    PolarChart: stub('PolarChart'),
    Bar: stub('Bar'),
    Pie: stub('Pie'),
  };
});

// FlashList behaves as a plain list in tests.
jest.mock('@shopify/flash-list', () => {
  const React = require('react');
  return {
    FlashList: ({
      data,
      renderItem,
    }: {
      data?: unknown[];
      renderItem?: (arg: { item: unknown; index: number }) => unknown;
    }) =>
      React.createElement(
        React.Fragment,
        null,
        (data ?? []).map((item, index) =>
          React.createElement(
            React.Fragment,
            { key: index },
            renderItem?.({ item, index }),
          ),
        ),
      ),
  };
});

Object.defineProperty(globalThis, 'crypto', {
  value: {
    randomUUID: jest.fn(() => '00000000-0000-4000-8000-000000000001'),
  },
});

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
