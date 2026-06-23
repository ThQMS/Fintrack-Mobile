/**
 * @format
 */

// Polyfill `crypto.randomUUID` — Hermes does not provide a global `crypto`.
// Used by the transactions domain (createTransaction).
import './src/core/polyfills/crypto-uuid';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
