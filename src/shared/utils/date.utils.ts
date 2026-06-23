import {
  format,
  startOfMonth,
  endOfMonth,
  parseISO,
  isValid,
} from 'date-fns';
import { ISODate, toISODate } from '../../core/types/common';

export const nowISO = (): ISODate => toISODate(new Date());

export const formatDate = (date: ISODate | string, pattern = 'dd/MM/yyyy'): string => {
  const parsed = typeof date === 'string' ? parseISO(date) : date;
  return isValid(parsed) ? format(parsed, pattern) : '';
};

export interface DateRange {
  from: ISODate;
  to: ISODate;
}

export const monthRange = (reference: Date = new Date()): DateRange => ({
  from: toISODate(startOfMonth(reference)),
  to: toISODate(endOfMonth(reference)),
});
