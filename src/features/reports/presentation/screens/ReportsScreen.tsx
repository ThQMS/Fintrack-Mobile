import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Screen } from '../../../../shared/components/Screen';
import { LoadingState } from '../../../../shared/components/LoadingState';
import { ErrorState } from '../../../../shared/components/ErrorState';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { useReports } from '../hooks/use-reports';
import { PeriodChart } from '../components/PeriodChart';
import { CategoryPieChart } from '../components/CategoryPieChart';

export const ReportsScreen: React.FC<{ accountId: string }> = ({
  accountId,
}) => {
  const { data, isLoading, error, refetch } = useReports(accountId);

  if (isLoading) {
    return <LoadingState message="Building reports…" />;
  }
  if (error || !data) {
    return <ErrorState message={error?.message} onRetry={refetch} />;
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Reports</Text>
        <Text style={styles.section}>Net by month</Text>
        <PeriodChart data={data.period} />
        <Text style={styles.section}>By category</Text>
        <CategoryPieChart items={data.byCategory} />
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
