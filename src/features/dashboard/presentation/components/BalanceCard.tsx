import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MoneyText } from '../../../../shared/components/MoneyText';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { Money } from '../../../transactions/domain/value-objects/money';
import { DashboardMonthIndicator } from '../../domain/use-cases/get-dashboard-summary.use-case';

interface BalanceCardProps {
  balance: Money;
  trend: DashboardMonthIndicator;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance, trend }) => (
  <View style={styles.card}>
    <Text style={styles.label}>Current balance</Text>
    <MoneyText cents={balance.toCents()} colored style={styles.balance} />

    <View style={styles.row}>
      <View style={styles.col}>
        <Text style={styles.subLabel}>Previous month</Text>
        <Text style={styles.trend}>{trend.direction}</Text>
      </View>
      <MoneyText
        cents={trend.difference.toCents()}
        style={styles.trendAmount}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  label: { ...typography.caption, color: colors.textSecondary },
  balance: { marginTop: spacing.xs },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  col: { flex: 1 },
  subLabel: { ...typography.caption, color: colors.textSecondary },
  trend: {
    ...typography.title,
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  trendAmount: { ...typography.title, color: colors.textPrimary },
});
