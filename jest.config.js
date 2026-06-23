module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  // Only *.test.* files are suites; __tests__/msw/* are shared helpers.
  testMatch: ['**/*.test.{ts,tsx,js,jsx}'],
  moduleNameMapper: {
    // msw v2 ships an `exports` map the React Native jest resolver can't read,
    // so point its entrypoints straight at their CommonJS builds.
    '^msw/node$': '<rootDir>/node_modules/msw/lib/node/index.js',
    '^msw$': '<rootDir>/node_modules/msw/lib/core/index.js',
  },
  transform: {
    // Same as the RN preset, plus `.mjs` so ESM-only deps (e.g. rettime) build.
    '^.+\\.(js|jsx|mjs|ts|tsx)$': 'babel-jest',
    '^.+\\.(bmp|gif|jpg|jpeg|mp4|png|psd|svg|webp)$':
      '<rootDir>/node_modules/@react-native/jest-preset/jest/assetFileTransformer.js',
  },
  transformIgnorePatterns: [
    // RN core + RN community/ESM packages (gesture-handler, navigation, etc.)
    // + msw's ESM-only transitive deps — all need Babel transforming.
    'node_modules/(?!((jest-)?react-native(-[a-z0-9-]+)?|@react-native(-community)?|@react-navigation|@tanstack|zustand|@mswjs|@open-draft|@bundled-es-modules|until-async|rettime|outvariant|strict-event-emitter|is-node-process|headers-polyfill)/)',
  ],
};
