import { describe, expect, it } from 'vitest';

import { RecordsUtil } from '@/utils/RecordsUtils';

describe('RecordsUtil.formatAmount', () => {
  it('formats income with a plus sign', () => {
    expect(RecordsUtil.formatAmount(1234.5, 'income')).toBe('+ ₹1,234.5');
  });

  it('formats expenses with a minus sign', () => {
    expect(RecordsUtil.formatAmount(1234.5, 'expense')).toBe('- ₹1,234.5');
  });

  it('formats transfers without a sign', () => {
    expect(RecordsUtil.formatAmount(1234.5, 'transfer')).toBe('₹1,234.5');
  });
});

describe('RecordsUtil.currencySymbol', () => {
  it('resolves the INR symbol for en-IN', () => {
    expect(RecordsUtil.currencySymbol('INR', 'en-IN')).toBe('₹');
  });

  it('throws for an invalid currency code', () => {
    expect(() => RecordsUtil.currencySymbol('NOT_A_CURRENCY', 'en-IN')).toThrow(
      RangeError
    );
  });
});
