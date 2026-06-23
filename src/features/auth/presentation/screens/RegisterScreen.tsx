import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../../../shared/components/Screen';
import { Input } from '../../../../shared/components/Input';
import { Button } from '../../../../shared/components/Button';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { failureMessage } from '../../../../shared/utils/failure.utils';
import { useAuthStore } from '../stores/auth.store';

interface RegisterScreenProps {
  onAuthenticated?: () => void;
  onNavigateLogin?: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onAuthenticated,
  onNavigateLogin,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, status, error } = useAuthStore();

  const handleRegister = async () => {
    const result = await register({ name, email, password });
    if (result.isOk()) {
      onAuthenticated?.();
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Create account</Text>
      </View>

      <Input
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
      />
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
        title="Create account"
        onPress={handleRegister}
        loading={status === 'loading'}
      />
      <Button
        title="I already have an account"
        variant="secondary"
        onPress={() => onNavigateLogin?.()}
        style={styles.secondary}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { marginBottom: spacing.xl, marginTop: spacing.xl },
  title: { ...typography.h1, color: colors.primary },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  secondary: { marginTop: spacing.sm },
});
