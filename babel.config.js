module.exports = {
  presets: ['module:@react-native/babel-preset'],
  // react-native-worklets/plugin MUST be listed last.
  // (reanimated v4 moved the worklets babel plugin into react-native-worklets.)
  plugins: ['react-native-worklets/plugin'],
};
