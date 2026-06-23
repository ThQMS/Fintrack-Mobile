import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { Transaction } from '../../../transactions/domain/entities/transaction';
import { TransactionCard } from '../../../transactions/presentation/components/TransactionCard';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
}) => (
  <View style={styles.container}>
    {transactions.length === 0 ? (
      <Text style={styles.empty}>No recent transactions</Text>
    ) : (
      transactions.map(transaction => (
        <TransactionCard key={transaction.id} transaction={transaction} />
      ))
    )}
  </View>
);

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  empty: { ...typography.body, color: colors.textSecondary },
});
