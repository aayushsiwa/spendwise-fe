import { describe, expect, it } from 'vitest';

import {
  getRecordValidationMessage,
  hasRecordValidationErrors,
  normalizeRecord,
  validateRecord,
} from '@/validations/Record';

const validRecord = {
  date: '2026-01-15',
  description: 'Coffee',
  category: 'food',
  amount: 12.5,
  type: 'expense' as const,
  note: 'morning',
};

describe('validateRecord', () => {
  it('accepts a valid record', () => {
    expect(validateRecord(validRecord)).toEqual({});
    expect(hasRecordValidationErrors(validateRecord(validRecord))).toBe(false);
  });

  it('rejects missing and malformed required fields', () => {
    const errors = validateRecord({
      date: '15-01-2026',
      description: '',
      category: '',
      amount: 0,
      type: 'refund' as never,
      note: '',
    });

    expect(errors).toEqual({
      date: 'Date must be in YYYY-MM-DD format',
      description: 'Description is required',
      category: 'Category is required',
      amount: 'Amount must be greater than 0',
      type: 'Type must be income, expense, or transfer',
    });
  });

  it('rejects impossible calendar dates', () => {
    expect(
      validateRecord({ ...validRecord, date: '2026-02-30' })
    ).toMatchObject({
      date: 'Date must be in YYYY-MM-DD format',
    });
  });

  it('enforces description and note length limits', () => {
    const errors = validateRecord({
      ...validRecord,
      description: 'a'.repeat(256),
      note: 'n'.repeat(1001),
    });

    expect(errors.description).toBe(
      'Description must be 255 characters or less'
    );
    expect(errors.note).toBe('Note must be 1000 characters or less');
    expect(getRecordValidationMessage(errors)).toContain(
      'Description must be 255 characters or less'
    );
  });
});

describe('normalizeRecord', () => {
  it('trims text fields and stores amounts as positive values', () => {
    expect(
      normalizeRecord({
        date: ' 2026-01-15 ',
        description: '  Coffee  ',
        category: ' food ',
        amount: -12.5,
        type: 'expense',
        note: '  morning  ',
      })
    ).toEqual({
      date: '2026-01-15',
      description: 'Coffee',
      category: 'food',
      amount: 12.5,
      type: 'expense',
      note: 'morning',
    });
  });
});
