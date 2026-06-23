import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { z } from 'zod';
import { Button } from '../../../../shared/components/Button';
import { Input } from '../../../../shared/components/Input';
import { Screen } from '../../../../shared/components/Screen';
import { colors, spacing, typography } from '../../../../shared/theme/theme';
import { CreateTransactionParams } from '../../domain/use-cases/create-transaction.use-case';
import { TransactionType } from '../../domain/value-objects/transaction-type';
import { CategoryPicker } from '../components/CategoryPicker';
import { MoneyInput } from '../components/MoneyInput';
import { defaultCategories } from '../constants/default-categories';
import { useCreateTransaction } from '../hooks/use-create-transaction';

const createTransactionSchema = z.object({
  accountId: z.string().min(1),
  categoryId: z.string().min(1, 'Select a category'),
  type: z.enum(['income', 'expense', 'transfer']),
  amountCents: z
    .number()
    .int()
    .positive('Amount must be a positive integer in cents'),
  description: z.string().trim().min(1, 'Description is required'),
  date: z.date(),
  notes: z.string().optional(),
  isRecurring: z.boolean().optional(),
  recurringInterval: z.enum(['monthly', 'weekly', 'yearly']).optional(),
}) satisfies z.ZodType<CreateTransactionParams>;

interface AddTransactionScreenProps {
  accountId: string;
  onSaved?: () => void;
}

type FieldErrors = Partial<Record<keyof CreateTransactionParams, string>>;

export const AddTransactionScreen: React.FC<AddTransactionScreenProps> = ({
  accountId,
  onSaved,
}) => {
  const [amountCents, setAmountCents] = useState(0);
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [categoryId, setCategoryId] = useState<string>(defaultCategories[0].id);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const { mutate, isPending, error } = useCreateTransaction();

  const filteredCategories = useMemo(
    () => defaultCategories.filter(category => category.type === type),
    [type],
  );

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    setCategoryId(
      defaultCategories.find(category => category.type === nextType)?.id ?? '',
    );
  };

  const handleSave = () => {
    const parsed = createTransactionSchema.safeParse({
      accountId,
      categoryId,
      type,
      amountCents,
      description,
      date: new Date(),
      isRecurring: false,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        accountId: flattened.accountId?.[0],
        categoryId: flattened.categoryId?.[0],
        type: flattened.type?.[0],
        amountCents: flattened.amountCents?.[0],
        description: flattened.description?.[0],
        date: flattened.date?.[0],
      });
      return;
    }

    setFieldErrors({});
    mutate(parsed.data, { onSuccess: () => onSaved?.() });
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>New transaction</Text>

        <View style={styles.typeRow}>
          {(['expense', 'income'] as const).map(item => (
            <Button
              key={item}
              title={item === 'expense' ? 'Expense' : 'Income'}
              variant={type === item ? 'primary' : 'secondary'}
              onPress={() => handleTypeChange(item)}
              style={styles.typeButton}
            />
          ))}
        </View>

        <MoneyInput
          valueCents={amountCents}
          onChangeCents={setAmountCents}
          error={fieldErrors.amountCents}
        />
        <CategoryPicker
          categories={filteredCategories}
          selectedId={categoryId}
          onSelect={category => setCategoryId(category.id)}
          error={fieldErrors.categoryId}
        />
        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="e.g. Groceries"
          error={fieldErrors.description}
        />

        {error ? <Text style={styles.error}>{error.message}</Text> : null}

        <Button title="Save" onPress={handleSave} loading={isPending} />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginVertical: spacing.md,
  },
  typeRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  typeButton: { flex: 1 },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.sm,
  },
});
