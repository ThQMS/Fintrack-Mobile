import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../../shared/theme/theme';
import { Category } from '../../domain/entities/category';

interface CategoryPickerProps {
  categories: Category[];
  selectedId: string;
  error?: string;
  onSelect: (category: Category) => void;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
  categories,
  selectedId,
  error,
  onSelect,
}) => (
  <View style={styles.container}>
    <Text style={styles.label}>Category</Text>
    <FlatList
      horizontal
      data={categories}
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const selected = item.id === selectedId;
        return (
          <Pressable
            onPress={() => onSelect(item)}
            style={[
              styles.item,
              { borderColor: item.color ?? colors.border },
              selected && styles.selected,
            ]}
          >
            <View
              style={[
                styles.swatch,
                { backgroundColor: item.color ?? colors.border },
              ]}
            >
              <Text style={styles.icon}>
                {item.icon ?? item.name.slice(0, 1)}
              </Text>
            </View>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
          </Pressable>
        );
      }}
    />
    {error ? <Text style={styles.error}>{error}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  list: { gap: spacing.sm },
  item: {
    width: 104,
    minHeight: 72,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    backgroundColor: colors.surface,
  },
  selected: { borderWidth: 2 },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  icon: { ...typography.caption, color: colors.textInverse },
  name: { ...typography.caption, color: colors.textPrimary },
  error: { ...typography.caption, color: colors.error, marginTop: spacing.xs },
});
