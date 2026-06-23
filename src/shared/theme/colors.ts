export const colors = {
  primary: '#2E7D32',
  primaryDark: '#1B5E20',
  accent: '#00BFA5',

  income: '#2E7D32',
  expense: '#C62828',

  background: '#FFFFFF',
  surface: '#F5F5F5',
  border: '#E0E0E0',

  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textInverse: '#FFFFFF',

  success: '#2E7D32',
  warning: '#F9A825',
  error: '#C62828',
} as const;

export type AppColors = typeof colors;
