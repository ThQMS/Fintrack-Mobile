import React, { useEffect, useMemo, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { RefreshControl, StyleSheet, View } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../../../../shared/components/Button';
import { EmptyState } from '../../../../shared/components/EmptyState';
import { ErrorState } from '../../../../shared/components/ErrorState';
import { LoadingState } from '../../../../shared/components/LoadingState';
import { Screen } from '../../../../shared/components/Screen';
import { spacing } from '../../../../shared/theme/theme';
import { Category } from '../../domain/entities/category';
import { Transaction } from '../../domain/entities/transaction';
import { TransactionFilters } from '../../domain/repositories/transaction-repository.interface';
import { FilterBottomSheet } from '../components/FilterBottomSheet';
import { SearchBar } from '../components/SearchBar';
import { TransactionCard } from '../components/TransactionCard';
import { defaultCategories } from '../constants/default-categories';
import { useTransactions } from '../hooks/use-transactions';

export const TransactionsScreen: React.FC<{ accountId: string }> = ({
  accountId,
}) => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState<TransactionFilters>({ accountId });
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(id);
  }, [search]);

  const queryFilters = useMemo<TransactionFilters>(
    () => ({
      ...filters,
      accountId,
      search: debouncedSearch || undefined,
    }),
    [accountId, debouncedSearch, filters],
  );

  const { data, isLoading, error, refetch, isFetching } =
    useTransactions(queryFilters);

  const categoryById = useMemo(
    () =>
      new Map<string, Category>(
        defaultCategories.map(category => [category.id, category]),
      ),
    [],
  );

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['transactions'] });
  };

  if (isLoading) {
    return <LoadingState message="Loading transactions..." />;
  }

  if (error) {
    return <ErrorState message={error.message} onRetry={refetch} />;
  }

  return (
    <Screen>
      <View style={styles.header}>
        <SearchBar value={search} onChangeText={setSearch} />
        <Button
          title="Filters"
          variant="secondary"
          onPress={() => setFiltersOpen(true)}
        />
      </View>
      <FlashList<Transaction>
        data={data ?? []}
        keyExtractor={(item: Transaction) => item.id}
        renderItem={({ item }: { item: Transaction }) => (
          <TransactionCard
            transaction={item}
            category={categoryById.get(item.categoryId)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="No transactions yet"
            description="Add your first one."
          />
        }
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refresh} />
        }
      />
      <FilterBottomSheet
        visible={filtersOpen}
        filters={queryFilters}
        categories={defaultCategories}
        onClose={() => setFiltersOpen(false)}
        onApply={setFilters}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { marginBottom: spacing.sm },
});
