export type ReportSection = 'settlement' | 'memo' | 'menus' | 'days' | 'cancels';

export const REPORT_SECTIONS: { value: ReportSection; label: string }[] = [
  { value: 'settlement', label: '수입과 지출' },
  { value: 'memo', label: '메모' },
  { value: 'menus', label: '메뉴별 판매' },
  { value: 'days', label: '날짜별 매출' },
  { value: 'cancels', label: '취소한 주문' },
];

export const DEFAULT_REPORT_SECTIONS: ReportSection[] = ['settlement', 'memo', 'menus', 'days'];
