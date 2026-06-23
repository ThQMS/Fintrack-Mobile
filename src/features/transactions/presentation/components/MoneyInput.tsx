import React from 'react';
import { TextInputProps } from 'react-native';
import { Input } from '../../../../shared/components/Input';

interface MoneyInputProps
  extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  label?: string;
  valueCents: number;
  error?: string;
  onChangeCents: (cents: number) => void;
}

const formatBRL = (cents: number): string =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);

const digitsToCents = (value: string): number => {
  const digits = value.replace(/\D/g, '');
  return digits ? Number(digits) : 0;
};

export const MoneyInput: React.FC<MoneyInputProps> = ({
  label = 'Amount',
  valueCents,
  error,
  onChangeCents,
  ...props
}) => (
  <Input
    label={label}
    value={formatBRL(valueCents)}
    onChangeText={value => onChangeCents(digitsToCents(value))}
    keyboardType="number-pad"
    error={error}
    {...props}
  />
);
