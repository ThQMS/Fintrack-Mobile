/** Misc presentation formatting helpers. */

export const capitalize = (value: string): string =>
  value.length === 0 ? value : value[0].toUpperCase() + value.slice(1);

export const truncate = (value: string, max = 32): string =>
  value.length <= max ? value : `${value.slice(0, max - 1)}…`;

export const formatPercent = (ratio: number, fractionDigits = 0): string =>
  `${(ratio * 100).toFixed(fractionDigits)}%`;
