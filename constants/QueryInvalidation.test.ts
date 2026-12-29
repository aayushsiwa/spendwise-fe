import { describe, expect, it } from 'vitest';

import {
  getKeysToInvalidate,
  queryDependencies,
} from '@/constants/QueryInvalidation';
import { QueryKeys } from '@/constants/QueryKeys';

describe('getKeysToInvalidate', () => {
  it('invalidates record-derived queries when records change', () => {
    expect(new Set(getKeysToInvalidate(QueryKeys.RECORDS))).toEqual(
      new Set([
        QueryKeys.RECORDS,
        QueryKeys.SUMMARIES,
        QueryKeys.SUMMARY,
        QueryKeys.SUMMARY_FILTER,
        QueryKeys.BUDGET_PROGRESS,
      ])
    );
  });

  it('invalidates only budget progress when budgets change', () => {
    expect(new Set(getKeysToInvalidate(QueryKeys.BUDGETS))).toEqual(
      new Set([QueryKeys.BUDGETS, QueryKeys.BUDGET_PROGRESS])
    );
  });

  it('returns only the changed key for an independent root', () => {
    expect(getKeysToInvalidate(QueryKeys.CATEGORIES)).toEqual([
      QueryKeys.CATEGORIES,
    ]);
  });

  it('declares dependencies only between known query keys', () => {
    const knownKeys = new Set(Object.values(QueryKeys));

    Object.values(queryDependencies).forEach((dependencies) => {
      dependencies?.forEach((dependency) => {
        expect(knownKeys.has(dependency)).toBe(true);
      });
    });
  });
});
