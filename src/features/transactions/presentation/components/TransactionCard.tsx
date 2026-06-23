import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MoneyText } from '../../../../shared/components/MoneyText';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { Category } from '../../domain/entities/category';
import { Transaction } from '../../domain/entities/transaction';
import { CategoryBadge } from './CategoryBadge';

interface TransactionCardProps {
  transaction: Transaction;
  category?: Pick<Category, 'name' | 'color' | 'icon'>;
  onPress?: (transaction: Transaction) => void;
}

const relativeDate = (date: Date): string => {
  const today = new Date();
  const startToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const startDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const diffDays = Math.round(
    (startToday.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000),
  );

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

const signedCents = (transaction: Transaction): number => {
  if (transaction.type === 'expense') return -transaction.amount.toCents();
  return transaction.amount.toCents();
};

const fallbackCategory = (
  transaction: Transaction,
): Pick<Category, 'name' | 'color' | 'icon'> => ({
  name: transaction.categoryId || 'Uncategorized',
  color: colors.background,
  icon: transaction.categoryId
    ? transaction.categoryId.slice(0, 1).toUpperCase()
    : '-',
});

export const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  category,
  onPress,
}) => (
  <Pressable style={styles.card} onPress={() => onPress?.(transaction)}>
    <View style={styles.left}>
      <Text style={styles.description} numberOfLines={1}>
        {transaction.description || 'No description'}
      </Text>
      <Text style={styles.date}>{relativeDate(transaction.date)}</Text>
      <CategoryBadge category={category ?? fallbackCategory(transaction)} />
    </View>
    <MoneyText cents={signedCents(transaction)} colored style={styles.amount} />
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  left: { flex: 1, gap: spacing.xs, marginRight: spacing.md },
  description: { ...typography.body, color: colors.textPrimary },
  date: { ...typography.caption, color: colors.textSecondary },
  amount: { ...typography.title },
});
