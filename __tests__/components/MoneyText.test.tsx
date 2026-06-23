import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { MoneyText } from '../../src/shared/components/MoneyText';
import { colors } from '../../src/shared/theme/theme';

const expectedBRL = (cents: number): string =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);

describe('MoneyText', () => {
  it('renders positive amount in green', async () => {
    await render(<MoneyText cents={1000} colored />);

    expect(screen.getByText(expectedBRL(1000)).props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: colors.income }),
      ]),
    );
  });

  it('renders negative amount in red', async () => {
    await render(<MoneyText cents={-1000} colored />);

    expect(screen.getByText(expectedBRL(-1000)).props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: colors.expense }),
      ]),
    );
  });

  it('formats Brazilian Real correctly', async () => {
    await render(<MoneyText cents={123456} />);

    expect(screen.getByText(expectedBRL(123456))).toBeTruthy();
  });

  it('never renders raw float number', async () => {
    await render(<MoneyText cents={30} />);

    expect(screen.queryByText('0.30000000000000004')).toBeNull();
    expect(screen.queryByText('0.3')).toBeNull();
  });
});
