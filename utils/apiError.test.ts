import { AxiosError } from 'axios';
import { describe, expect, it } from 'vitest';

import { getApiErrorMessage } from '@/utils/apiError';

const axiosError = (data: unknown) =>
  new AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    data,
    status: 400,
    statusText: 'Bad Request',
    headers: {},
    config: { headers: {} } as never,
  });

describe('getApiErrorMessage', () => {
  it('joins structured validation detail messages', () => {
    const error = axiosError({
      error: {
        message: 'Validation failed',
        details: {
          date: { message: 'Date is required' },
          amount: 'Amount must be greater than 0',
          category: { message: '   ' },
        },
      },
    });

    expect(getApiErrorMessage(error)).toBe(
      'Date is required, Amount must be greater than 0'
    );
  });

  it('falls back to the API error message', () => {
    expect(
      getApiErrorMessage(axiosError({ error: { message: 'Record not found' } }))
    ).toBe('Record not found');
  });

  it('falls back to a top-level message', () => {
    expect(getApiErrorMessage(axiosError({ message: 'Import failed' }))).toBe(
      'Import failed'
    );
  });

  it('uses a normal Error message', () => {
    expect(getApiErrorMessage(new Error('Network down'))).toBe('Network down');
  });

  it('uses the caller-provided fallback for unknown values', () => {
    expect(getApiErrorMessage({ unexpected: true }, 'Could not save')).toBe(
      'Could not save'
    );
    expect(getApiErrorMessage(null)).toBe('Something went wrong');
  });
});
