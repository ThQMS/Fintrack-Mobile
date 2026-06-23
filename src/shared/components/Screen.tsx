import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme/theme';

interface ScreenProps {
  children: React.ReactNode;
  padded?: boolean;
  edges?: readonly Edge[];
  style?: ViewStyle;
}

/** Base screen wrapper handling safe-area insets and background. */
export const Screen: React.FC<ScreenProps> = ({
  children,
  padded = true,
  edges = ['top', 'bottom'],
  style,
}) => (
  <SafeAreaView style={styles.safe} edges={edges}>
    <View style={[styles.content, padded && styles.padded, style]}>
      {children}
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
  padded: { padding: spacing.md },
});
