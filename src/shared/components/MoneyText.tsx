import React from 'react';
import { StyleSheet, Text, TextStyle } from 'react-native';
import { colors, typography } from '../theme/theme';
import { formatMoney } from '../utils/money.utils';

interface MoneyTextProps {
  cents: number;
  /** Colors negative red / positive green when true. */
  colored?: boolean;
  style?: TextStyle;
}

export const MoneyText: React.FC<MoneyTextProps> = ({
  cents,
  colored,
  style,
}) => {
  const color = colored
    ? cents < 0
      ? colors.expense
      : colors.income
    : colors.textPrimary;
  return (
    <Text style={[styles.text, { color }, style]}>{formatMoney(cents)}</Text>
  );
};

const styles = StyleSheet.create({
  text: { ...typography.money },
});
