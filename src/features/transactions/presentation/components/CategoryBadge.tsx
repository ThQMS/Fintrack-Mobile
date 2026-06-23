import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { Category } from '../../domain/entities/category';

interface CategoryBadgeProps {
  category: Pick<Category, 'name' | 'color' | 'icon'>;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => (
  <View
    style={[
      styles.badge,
      { backgroundColor: category.color ?? colors.surface },
    ]}
  >
    {category.icon ? <Text style={styles.icon}>{category.icon}</Text> : null}
    <Text style={styles.label}>{category.name}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  icon: { marginRight: spacing.xs },
  label: { ...typography.caption, color: colors.textPrimary },
});
