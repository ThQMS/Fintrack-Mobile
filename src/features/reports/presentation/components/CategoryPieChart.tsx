import React from 'react';
import { StyleSheet, View } from 'react-native';
import { PolarChart, Pie } from 'victory-native';
import { colors, radius, spacing } from '../../../../shared/theme/theme';
import { CategorySummary } from '../../../transactions/domain/repositories/transaction-repository.interface';

const PALETTE = [
  '#2E7D32',
  '#00BFA5',
  '#F9A825',
  '#C62828',
  '#5E35B1',
  '#1565C0',
];

interface PieDatum {
  // Index signature lets victory-native@41 infer labelKey/valueKey/colorKey.
  [key: string]: string | number;
  label: string;
  value: number;
  color: string;
}

interface CategoryPieChartProps {
  items: CategorySummary[];
  labelFor?: (categoryId: string | null) => string;
}

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({
  items,
  labelFor = id => id ?? 'Uncategorized',
}) => {
  const data: PieDatum[] = items.map((item, index) => ({
    label: labelFor(item.categoryId),
    value: item.total.toCents() / 100,
    color: PALETTE[index % PALETTE.length],
  }));

  return (
    <View style={styles.container}>
      <PolarChart
        data={data}
        labelKey="label"
        valueKey="value"
        colorKey="color"
      >
        <Pie.Chart innerRadius="55%" />
      </PolarChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 260,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
});
