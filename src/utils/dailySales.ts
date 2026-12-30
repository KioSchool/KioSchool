import type { DailySalesRow } from '@@types/festivalPass';
import { MAX_TABLE_COUNT } from '@constants/layout';

const TABLE_COUNT_STEPS = [-10, 0, 10, 20];

export interface ComparedDailySales extends DailySalesRow {
  revenue: NonNullable<DailySalesRow['revenue']>;
}

/** 우리 테이블 개수와 앞뒤로 10개씩 차이 나는 개수 */
export const getComparedTableCounts = (tableCount: number): number[] =>
  TABLE_COUNT_STEPS.map((step) => tableCount + step).filter((count) => count > 0 && count <= MAX_TABLE_COUNT);

export const hasRevenue = (row: DailySalesRow): row is ComparedDailySales => row.revenue !== null;
