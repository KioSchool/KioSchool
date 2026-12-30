import type { BenchmarkMetric, MenuPairs, MenuPrice, PopularMenu, PrepQuantities, SettlementInput, SoldOutItem, TableUsage } from '@@types/festivalPass';

const EXAMPLE_DATE = '2027-05-19';
const EXAMPLE_TODAY = '2027-05-20';

export const EXAMPLE_TABLE_COUNT = 20;
export const EXAMPLE_STAY_DIFFERENCE = -10;
export const EXAMPLE_ORDER_REVENUE = 4_052_000;
export const EXAMPLE_DAY_COUNT = 3;

const createMenuPrice = (productId: number, name: string, price: number, priceP25: number, priceP75: number): MenuPrice => ({
  productId,
  name,
  kind: 'FOOD',
  price,
  workspaceCount: 24,
  priceP25,
  priceMedian: (priceP25 + priceP75) / 2,
  priceP75,
  unavailableReason: null,
});

export const EXAMPLE_MENU_PRICES: MenuPrice[] = [
  createMenuPrice(1, '닭꼬치', 5000, 4000, 6000),
  createMenuPrice(2, '떡볶이', 7000, 8000, 10000),
  createMenuPrice(3, '어묵탕', 8000, 7000, 12000),
  createMenuPrice(4, '감자튀김', 6000, 7000, 9000),
  createMenuPrice(5, '주먹밥', 5000, 4000, 6000),
];

const createPopularMenu = (name: string, priceMedian: number): PopularMenu => ({
  name,
  priceMedian,
  workspaceCount: 30,
  workspaceShare: 0.3,
  quantityShare: 0.1,
});

export const EXAMPLE_POPULAR_MENUS: PopularMenu[] = [
  createPopularMenu('소떡소떡', 4000),
  createPopularMenu('계란말이', 9000),
  createPopularMenu('김치볶음밥', 8000),
  createPopularMenu('콘치즈', 5000),
];

const createSoldOutItem = (productId: number, name: string, price: number, time: string, shortageQuantity: number): SoldOutItem => ({
  productId,
  name,
  price,
  soldOutAt: `${EXAMPLE_DATE}T${time}:00`,
  resumedAt: null,
  soldQuantity: 28,
  ordersBefore: null,
  ordersBeforeWithMenu: null,
  ordersAfter: null,
  shortageQuantity,
  missedRevenue: price * shortageQuantity,
  missedSlots: [],
  unavailableReason: null,
});

export const EXAMPLE_SOLD_OUT_ITEMS: SoldOutItem[] = [
  createSoldOutItem(1, '닭꼬치', 5000, '21:20', 10),
  createSoldOutItem(2, '떡볶이', 7000, '22:05', 4),
  createSoldOutItem(3, '어묵탕', 8000, '22:20', 3),
];

const createPairProduct = (productId: number, name: string, price: number) => ({ productId, name, price, kind: 'FOOD' as const });

export const EXAMPLE_MENU_PAIRS: MenuPairs = {
  orderCount: 74,
  pairs: [
    { orderCount: 13, products: [createPairProduct(1, '닭꼬치', 5000), createPairProduct(2, '떡볶이', 7000)] },
    { orderCount: 9, products: [createPairProduct(3, '어묵탕', 8000), createPairProduct(5, '주먹밥', 5000)] },
    { orderCount: 7, products: [createPairProduct(2, '떡볶이', 7000), createPairProduct(4, '감자튀김', 6000)] },
  ],
};

const createPrepMenu = (productId: number, name: string, soldQuantity: number, shortageQuantity: number) => ({
  productId,
  name,
  soldQuantity,
  shortageQuantity,
  recommendedQuantity: soldQuantity + shortageQuantity,
});

export const EXAMPLE_PREP: PrepQuantities = {
  date: EXAMPLE_TODAY,
  openAt: `${EXAMPLE_TODAY}T18:30:00`,
  closeAt: '2027-05-21T00:00:00',
  expectedOrders: 74,
  expectedOrdersBasis: 'LAST_BUSINESS_DAY',
  estimates: {
    lastBusinessDay: { orders: 74, unavailableReason: null },
    similarTables: { group: 'SIMILAR_TABLES', orders: 63, workspaceCount: 40, unavailableReason: null },
  },
  lastDayIncreaseShare: null,
  base: {
    date: EXAMPLE_DATE,
    closed: true,
    orderCount: 74,
    firstOrderAt: `${EXAMPLE_DATE}T18:41:00`,
    lastOrderAt: `${EXAMPLE_DATE}T23:38:00`,
    openAt: `${EXAMPLE_DATE}T18:30:00`,
    closeAt: `${EXAMPLE_TODAY}T00:00:00`,
  },
  menus: [
    createPrepMenu(1, '닭꼬치', 28, 10),
    createPrepMenu(2, '떡볶이', 25, 4),
    createPrepMenu(3, '어묵탕', 18, 3),
    createPrepMenu(4, '감자튀김', 17, 0),
    createPrepMenu(5, '주먹밥', 15, 0),
  ],
  unavailableReason: null,
};

const EXAMPLE_USED_TABLES: [string, number][] = [
  ['18:30', 4],
  ['19:00', 9],
  ['19:30', 13],
  ['20:00', 16],
  ['20:30', 18],
  ['21:00', 18],
  ['21:30', 17],
  ['22:00', 14],
  ['22:30', 9],
  ['23:00', 6],
  ['23:30', 2],
];

export const EXAMPLE_TABLE_USAGE: TableUsage = {
  date: EXAMPLE_DATE,
  tableCount: EXAMPLE_TABLE_COUNT,
  slots: EXAMPLE_USED_TABLES.map(([time, usedTables]) => ({ startAt: `${EXAMPLE_DATE}T${time}:00`, usedTables })),
  maxUsedTables: 18,
  peakFrom: `${EXAMPLE_DATE}T20:30:00`,
  peakUntil: `${EXAMPLE_DATE}T21:30:00`,
  stay: { medianMinutes: 70, sessionCount: 62, unavailableReason: null },
  full: { minutes: 0, freedCount: null, refilledCount: null, unavailableReason: null },
};

export const EXAMPLE_METRICS: BenchmarkMetric[] = [
  {
    metric: 'REVENUE_PER_USED_TABLE',
    value: 76000,
    unavailableReason: null,
    groups: [
      { group: 'SAME_DAY', workspaceCount: 36, rank: 11, differenceFromMedian: 11000, side: 'TOP', percent: 31, unavailableReason: null },
      { group: 'ALL_TIME', workspaceCount: 173, rank: 93, differenceFromMedian: -2000, side: 'BOTTOM', percent: 47, unavailableReason: null },
    ],
  },
  {
    metric: 'AVERAGE_ORDER_AMOUNT',
    value: 16400,
    unavailableReason: null,
    groups: [
      { group: 'SAME_DAY', workspaceCount: 36, rank: 26, differenceFromMedian: -4000, side: 'BOTTOM', percent: 31, unavailableReason: null },
      { group: 'ALL_TIME', workspaceCount: 173, rank: 136, differenceFromMedian: -5000, side: 'BOTTOM', percent: 22, unavailableReason: null },
    ],
  },
];

export const EXAMPLE_SETTLEMENT: SettlementInput = {
  items: [
    { kind: 'EXPENSE', name: '재료비', unitPrice: 1_050_000, quantity: 1 },
    { kind: 'EXPENSE', name: '술, 음료', unitPrice: 32_000, quantity: 12 },
    { kind: 'EXPENSE', name: '테이블, 천막 대여', unitPrice: 246_000, quantity: 1 },
  ],
  reserveAmount: 0,
  memberCount: 8,
  memo: '',
};
