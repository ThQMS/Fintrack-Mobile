import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../../shared/components/Button';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { Category } from '../../domain/entities/category';
import { TransactionFilters } from '../../domain/repositories/transaction-repository.interface';
import { TransactionType } from '../../domain/value-objects/transaction-type';
import { CategoryPicker } from './CategoryPicker';

interface FilterBottomSheetProps {
  visible: boolean;
  filters: TransactionFilters;
  categories: Category[];
  onClose: () => void;
  onApply: (filters: TransactionFilters) => void;
}

type Period = 'all' | '30' | '90';

const periodFromFilters = (filters: TransactionFilters): Period => {
  if (!filters.dateFrom) return 'all';
  const ageDays = Math.round(
    (Date.now() - filters.dateFrom.getTime()) / (24 * 60 * 60 * 1000),
  );
  return ageDays > 45 ? '90' : '30';
};

const periodDates = (
  period: Period,
): Pick<TransactionFilters, 'dateFrom' | 'dateTo'> => {
  if (period === 'all') return {};
  const dateFrom = new Date();
  dateFrom.setDate(dateFrom.getDate() - Number(period));
  return { dateFrom, dateTo: new Date() };
};

export const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  filters,
  categories,
  onClose,
  onApply,
}) => {
  const [type, setType] = useState<TransactionType | undefined>(filters.type);
  const [categoryId, setCategoryId] = useState(filters.categoryId ?? '');
  const [period, setPeriod] = useState<Period>(periodFromFilters(filters));
  const visibleCategories = type
    ? categories.filter(category => category.type === type)
    : categories;

  const apply = () => {
    onApply({
      ...filters,
      type,
      categoryId: categoryId || undefined,
      ...periodDates(period),
    });
    onClose();
  };

  const clear = () => {
    setType(undefined);
    setCategoryId('');
    setPeriod('all');
    onApply({
      accountId: filters.accountId,
      search: filters.search,
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <Text style={styles.title}>Filters</Text>
        <View style={styles.row}>
          {(['income', 'expense'] as const).map(item => (
            <Button
              key={item}
              title={item === 'income' ? 'Income' : 'Expense'}
              variant={type === item ? 'primary' : 'secondary'}
              onPress={() => {
                setType(type === item ? undefined : item);
                setCategoryId('');
              }}
              style={styles.button}
            />
          ))}
        </View>
        <CategoryPicker
          categories={visibleCategories}
          selectedId={categoryId}
          onSelect={category => setCategoryId(category.id)}
        />
        <View style={styles.row}>
          {(['all', '30', '90'] as const).map(item => (
            <Button
              key={item}
              title={item === 'all' ? 'All' : `${item} days`}
              variant={period === item ? 'primary' : 'secondary'}
              onPress={() => setPeriod(item)}
              style={styles.button}
            />
          ))}
        </View>
        <View style={styles.actions}>
          <Button
            title="Clear"
            variant="secondary"
            onPress={clear}
            style={styles.button}
          />
          <Button title="Apply" onPress={apply} style={styles.button} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  row: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.sm },
  button: { flex: 1 },
});
