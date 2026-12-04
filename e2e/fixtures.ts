import { APIRequestContext, APIResponse, devices, expect, Page, test as base } from '@playwright/test';

const TABLE_COUNT = 3;
const PRODUCTS = [
  { name: '닭꼬치', price: 4000 },
  { name: '콜라', price: 2000 },
];

interface OrderSession {
  id: number;
}

interface Table {
  tableNumber: number;
  tableHash: string;
  orderSession: OrderSession | null;
}

async function send<T = unknown>(pending: Promise<APIResponse>) {
  const response = await pending;
  expect(response.ok(), `${response.url()} → ${response.status()} ${await response.text()}`).toBe(true);
  return (await response.json()) as T;
}

class Shop {
  constructor(private readonly request: APIRequestContext, readonly id: number) {}

  static async create(request: APIRequestContext) {
    const { id } = await send<{ id: number }>(request.post('/api/admin/workspace', { data: { name: 'E2E 주점', description: 'E2E' } }));
    await send(request.post('/api/admin/workspace/table-count', { data: { workspaceId: id, tableCount: TABLE_COUNT } }));
    await send(request.post('/api/admin/workspace/onboarding', { data: { workspaceId: id, isOnboarding: false } }));
    for (const product of PRODUCTS) {
      const body = JSON.stringify({ ...product, description: '', workspaceId: id, productCategoryId: null });
      await send(request.post('/api/admin/product', { multipart: { body: { name: 'body', mimeType: 'application/json', buffer: Buffer.from(body) } } }));
    }

    return new Shop(request, id);
  }

  async getTable(tableNumber: number) {
    const tables = await send<Table[]>(this.request.get('/api/admin/workspace/tables', { params: { workspaceId: this.id } }));
    const table = tables.find((it) => it.tableNumber === tableNumber);
    if (!table) throw new Error(`${tableNumber}번 테이블이 없습니다.`);
    return table;
  }

  async startTable(tableNumber: number) {
    return send<OrderSession>(this.request.post('/api/admin/order/session/start', { data: { workspaceId: this.id, tableNumber } }));
  }

  async getOrderStatus(orderId: string) {
    const { status } = await send<{ status: string }>(this.request.get('/api/order', { params: { orderId } }));
    return status;
  }

  getAdminPath(page: string) {
    return `/admin/workspace/${this.id}/${page}`;
  }

  async getOrderPath(tableNumber: number) {
    const { tableHash } = await this.getTable(tableNumber);
    const query = new URLSearchParams({ workspaceId: String(this.id), tableNo: String(tableNumber), tableHash });
    return `/order?${query.toString()}`;
  }
}

interface Fixtures {
  shop: Shop;
  openAdminPage: (page: string) => Promise<Page>;
  openCustomerPage: (tableNumber: number) => Promise<Page>;
}

export const test = base.extend<Fixtures>({
  // 테스트마다 새 주점을 쓰므로 앞 테스트가 남긴 세션·주문과 섞이지 않는다
  shop: async ({ request }, use) => {
    await use(await Shop.create(request));
  },

  context: async ({ context }, use) => {
    await context.route(/sentry\.io/, (route) => route.abort());
    await use(context);
  },

  openAdminPage: async ({ context, shop }, use) => {
    await use(async (path) => {
      const page = await context.newPage();
      await page.goto(shop.getAdminPath(path));
      return page;
    });
  },

  openCustomerPage: async ({ browser, shop }, use) => {
    const context = await browser.newContext({ ...devices['iPhone 14'], storageState: { cookies: [], origins: [] } });
    await context.route(/sentry\.io/, (route) => route.abort());
    await use(async (tableNumber) => {
      const page = await context.newPage();
      await page.goto(await shop.getOrderPath(tableNumber));
      return page;
    });
    await context.close();
  },
});

export { expect };
