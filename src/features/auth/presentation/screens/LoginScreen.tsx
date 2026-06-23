import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../../../shared/components/Screen';
import { Input } from '../../../../shared/components/Input';
import { Button } from '../../../../shared/components/Button';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { useAuthStore } from '../stores/auth.store';
import { failureMessage } from '../../../../shared/utils/failure.utils';

interface LoginScreenProps {
  onAuthenticated?: () => void;
  onNavigateRegister?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onAuthenticated,
  onNavigateRegister,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, status, error } = useAuthStore();

  const handleLogin = async () => {
    const result = await login({ email, password });
    if (result.isOk()) {
      onAuthenticated?.();
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>FinanceTracker</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
      </View>

      <Input
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@example.com"
      />
      <Input
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••••"
      />

      {error ? <Text style={styles.error}>{failureMessage(error)}</Text> : null}

      <Button
        title="Sign in"
        onPress={handleLogin}
        loading={status === 'loading'}
      />
      <Button
        title="Create an account"
        variant="secondary"
        onPress={() => onNavigateRegister?.()}
        style={styles.secondary}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { marginBottom: spacing.xl, marginTop: spacing.xl },
  title: { ...typography.h1, color: colors.primary },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  secondary: { marginTop: spacing.sm },
});
