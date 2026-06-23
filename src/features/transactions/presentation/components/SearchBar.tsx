import React from 'react';
import { Input } from '../../../../shared/components/Input';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
}) => (
  <Input
    value={value}
    onChangeText={onChangeText}
    placeholder="Search transactions"
    autoCapitalize="none"
  />
);
