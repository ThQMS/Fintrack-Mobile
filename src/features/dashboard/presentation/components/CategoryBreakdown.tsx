import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { formatPercent } from '../../../../shared/utils/format.utils';
import { MoneyText } from '../../../../shared/components/MoneyText';
import { CategorySummary } from '../../../transactions/domain/repositories/transaction-repository.interface';

interface CategoryBreakdownProps {
  categories: CategorySummary[];
  labelFor?: (categoryId: string | null) => string;
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  categories,
  labelFor = id => id ?? 'Uncategorized',
}) => {
  const total = categories.reduce((acc, i) => acc + i.total.toCents(), 0) || 1;
  return (
    <View style={styles.container}>
      {categories.map(item => (
        <View key={item.categoryId ?? 'none'} style={styles.row}>
          <Text style={styles.label} numberOfLines={1}>
            {labelFor(item.categoryId)}
          </Text>
          <Text style={styles.percent}>
            {formatPercent(item.total.toCents() / total)}
          </Text>
          <MoneyText cents={item.total.toCents()} style={styles.amount} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  label: { ...typography.body, color: colors.textPrimary, flex: 1 },
  percent: {
    ...typography.caption,
    color: colors.textSecondary,
    width: 56,
    textAlign: 'right',
  },
  amount: {
    ...typography.body,
    color: colors.textPrimary,
    width: 110,
    textAlign: 'right',
  },
});
