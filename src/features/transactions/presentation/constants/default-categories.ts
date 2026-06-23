import { toUUID } from '../../../../core/types/common';
import { Category } from '../../domain/entities/category';

export const defaultCategories: Category[] = [
  {
    id: toUUID('food'),
    name: 'Food',
    type: 'expense',
    icon: 'F',
    color: '#C62828',
  },
  {
    id: toUUID('home'),
    name: 'Home',
    type: 'expense',
    icon: 'H',
    color: '#1565C0',
  },
  {
    id: toUUID('transport'),
    name: 'Transport',
    type: 'expense',
    icon: 'T',
    color: '#5E35B1',
  },
  {
    id: toUUID('salary'),
    name: 'Salary',
    type: 'income',
    icon: '$',
    color: '#2E7D32',
  },
  {
    id: toUUID('bonus'),
    name: 'Bonus',
    type: 'income',
    icon: '+',
    color: '#00BFA5',
  },
];
