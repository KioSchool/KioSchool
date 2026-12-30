import orderBy from 'lodash/orderBy';
import type { FestivalDay, MenuSales, SettlementInput } from '@@types/festivalPass';
import type { Order } from '@@types/index';
import { formatClock, formatDayLabel, formatShortDay } from './festivalPassTime';
import { formatAverageCurrency, formatCurrency, formatNumber } from './formatNumber';
import { getItemAmount, getSettlementTotals } from './settlement';

const UNNAMED_ITEM = '이름 없음';

export interface ReportTable {
  title: string;
  headers: string[];
  rows: string[][];
  footer?: string[];
  textHeaders?: string[];
}

const formatPriceRange = (minPrice: number, maxPrice: number): string =>
  minPrice === maxPrice ? formatCurrency(minPrice) : `${formatNumber(minPrice)}~${formatCurrency(maxPrice)}`;

export function buildSettlementTable(orderRevenue: number, draft: SettlementInput): ReportTable {
  const totals = getSettlementTotals(orderRevenue, draft);
  const itemRows = draft.items
    .filter((item) => item.name.trim() !== '' || item.unitPrice > 0)
    .map((item) => ({
      kind: item.kind,
      cells: [
        item.kind === 'INCOME' ? '수입' : '지출',
        item.name.trim() || UNNAMED_ITEM,
        formatNumber(item.unitPrice),
        formatNumber(item.quantity),
        formatCurrency(getItemAmount(item)),
      ],
    }));
  const incomeRows = itemRows.filter(({ kind }) => kind === 'INCOME').map(({ cells }) => cells);
  const expenseRows = itemRows.filter(({ kind }) => kind === 'EXPENSE').map(({ cells }) => cells);
  const shareRow = totals.perMember === null ? [] : [['', `한 명에 (${draft.memberCount}명)`, '', '', formatCurrency(totals.perMember)]];

  return {
    title: '수입과 지출',
    headers: ['구분', '항목', '가격', '개수', '금액'],
    textHeaders: ['항목'],
    rows: [
      ['수입', '키오스쿨 매출', '', '', formatCurrency(orderRevenue)],
      ...incomeRows,
      ['', '수입 합계', '', '', formatCurrency(totals.income)],
      ...expenseRows,
      ['', '지출 합계', '', '', formatCurrency(totals.expense)],
      ...shareRow,
    ],
    footer: ['', '남은 돈', '', '', formatCurrency(totals.remaining)],
  };
}

export function buildMenuTable({ menus }: MenuSales, days: FestivalDay[]): ReportTable {
  const getDayQuantity = (menuDays: MenuSales['menus'][number]['days'], date: string) => menuDays.find((day) => day.date === date)?.quantity ?? 0;
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

  return {
    title: '메뉴별 판매',
    headers: ['메뉴', '가격', ...days.map(({ date }) => formatShortDay(date)), '합계', '매출'],
    rows: orderBy(menus, 'revenue', 'desc').map((menu) => [
      menu.name,
      formatPriceRange(menu.minPrice, menu.maxPrice),
      ...days.map(({ date }) => formatNumber(getDayQuantity(menu.days, date))),
      `${formatNumber(menu.quantity)}개`,
      formatCurrency(menu.revenue),
    ]),
    footer: [
      '합계',
      '',
      ...days.map(({ date }) => formatNumber(sum(menus.map((menu) => getDayQuantity(menu.days, date))))),
      `${formatNumber(sum(menus.map(({ quantity }) => quantity)))}개`,
      formatCurrency(sum(menus.map(({ revenue }) => revenue))),
    ],
  };
}

export interface DayRecord {
  date: string;
  orderCount: number;
  revenue: number;
}

export const getDayRecords = ({ menus }: MenuSales, days: FestivalDay[]): DayRecord[] =>
  days.map(({ date, orderCount }) => ({
    date,
    orderCount,
    revenue: menus.reduce((sum, menu) => sum + (menu.days.find((day) => day.date === date)?.revenue ?? 0), 0),
  }));

const formatAverage = (revenue: number, orderCount: number): string => (orderCount > 0 ? formatAverageCurrency(revenue / orderCount) : '-');

export function buildDayTable(records: DayRecord[]): ReportTable {
  const orderCount = records.reduce((sum, record) => sum + record.orderCount, 0);
  const revenue = records.reduce((sum, record) => sum + record.revenue, 0);

  return {
    title: '날짜별 매출',
    headers: ['날짜', '주문', '평균 주문 금액', '매출'],
    rows: records.map((record) => [
      formatDayLabel(record.date),
      `${formatNumber(record.orderCount)}건`,
      formatAverage(record.revenue, record.orderCount),
      formatCurrency(record.revenue),
    ]),
    footer: ['합계', `${formatNumber(orderCount)}건`, formatAverage(revenue, orderCount), formatCurrency(revenue)],
  };
}

export function buildCancelTable(orders: Order[]): ReportTable {
  return {
    title: '취소한 주문',
    headers: ['주문 시각', '테이블', '메뉴', '금액'],
    textHeaders: ['메뉴'],
    rows: orders.map((order) => [
      `${formatShortDay(order.createdAt)} ${formatClock(order.createdAt)}`,
      `${order.tableNumber}번`,
      order.orderProducts.map(({ productName, quantity }) => `${productName} ${quantity}개`).join(', '),
      formatCurrency(order.totalPrice),
    ]),
    footer: ['합계', '', `${formatNumber(orders.length)}건`, formatCurrency(orders.reduce((sum, { totalPrice }) => sum + totalPrice, 0))],
  };
}

const toRows = ({ title, headers, rows, footer }: ReportTable): string[][] => [[title], headers, ...rows, ...(footer ? [footer] : [])];

export const toReportRows = (tables: ReportTable[]): string[][] => tables.flatMap((table, index) => (index === 0 ? toRows(table) : [[], ...toRows(table)]));

/** 엑셀이나 노션에 붙여 넣으면 칸이 나뉘도록 탭으로 잇는다 */
export const toReportText = (tables: ReportTable[]): string =>
  toReportRows(tables)
    .map((row) => row.join('\t'))
    .join('\n');
