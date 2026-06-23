import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CartesianChart, Bar } from 'victory-native';
import { colors, radius, spacing } from '../../../../shared/theme/theme';
import { CashFlowData } from '../../../transactions/domain/repositories/transaction-repository.interface';

interface CashFlowChartProps {
  data: CashFlowData[];
}

interface ChartDatum {
  // Index signature lets victory-native@41 infer xKey/yKeys generics.
  [key: string]: string | number;
  label: string;
  income: number;
  expense: number;
}

/**
 * Income vs expense bars per month. victory-native@40 renders with Skia, so the
 * host app must wrap the tree in a GestureHandlerRootView (see App.tsx).
 */
export const CashFlowChart: React.FC<CashFlowChartProps> = ({ data }) => {
  const chartData: ChartDatum[] = data.map(p => ({
    label: p.month,
    income: p.income.toCents() / 100,
    expense: p.expenses.toCents() / 100,
  }));

  return (
    <View style={styles.container}>
      <CartesianChart
        data={chartData}
        xKey="label"
        yKeys={['income', 'expense']}
      >
        {({ points: chartPoints, chartBounds }) => (
          <>
            <Bar
              points={chartPoints.income}
              chartBounds={chartBounds}
              color={colors.income}
              roundedCorners={{ topLeft: 4, topRight: 4 }}
            />
            <Bar
              points={chartPoints.expense}
              chartBounds={chartBounds}
              color={colors.expense}
              roundedCorners={{ topLeft: 4, topRight: 4 }}
            />
          </>
        )}
      </CartesianChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 220,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
});
