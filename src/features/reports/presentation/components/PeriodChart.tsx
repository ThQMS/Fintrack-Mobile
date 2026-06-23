import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CartesianChart, Bar } from 'victory-native';
import { colors, radius, spacing } from '../../../../shared/theme/theme';
import { CashFlowData } from '../../../transactions/domain/repositories/transaction-repository.interface';

export const PeriodChart: React.FC<{ data: CashFlowData[] }> = ({ data }) => {
  const chartData = data.map(p => ({
    label: p.month,
    net: p.net.toCents() / 100,
  }));

  return (
    <View style={styles.container}>
      <CartesianChart data={chartData} xKey="label" yKeys={['net']}>
        {({ points, chartBounds }) => (
          <Bar
            points={points.net}
            chartBounds={chartBounds}
            color={colors.primary}
            roundedCorners={{ topLeft: 4, topRight: 4 }}
          />
        )}
      </CartesianChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 240,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
});
