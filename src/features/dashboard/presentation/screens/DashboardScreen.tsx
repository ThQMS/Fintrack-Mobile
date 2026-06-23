import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { ErrorState } from '../../../../shared/components/ErrorState';
import { LoadingState } from '../../../../shared/components/LoadingState';
import { Screen } from '../../../../shared/components/Screen';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { BalanceCard } from '../components/BalanceCard';
import { CashFlowChart } from '../components/CashFlowChart';
import { CategoryBreakdown } from '../components/CategoryBreakdown';
import { RecentTransactions } from '../components/RecentTransactions';
import { useDashboardSummary } from '../hooks/use-dashboard-summary';

export const DashboardScreen: React.FC<{ accountId: string }> = ({
  accountId,
}) => {
  const {
    data: summary,
    isLoading,
    error,
    refetch,
  } = useDashboardSummary(accountId);

  if (isLoading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  if (error || !summary) {
    return <ErrorState message={error?.message} onRetry={refetch} />;
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Dashboard</Text>
        <BalanceCard
          balance={summary.balance}
          trend={summary.trendVsPreviousMonth}
        />
        <Text style={styles.section}>Cash flow</Text>
        <CashFlowChart data={summary.cashFlow} />
        <Text style={styles.section}>By category</Text>
        <CategoryBreakdown categories={summary.byCategory} />
        <Text style={styles.section}>Recent transactions</Text>
        <RecentTransactions transactions={summary.recentTransactions} />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  section: {
    ...typography.title,
    color: colors.textPrimary,
    marginVertical: spacing.md,
  },
});
