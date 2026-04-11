import { test as base } from './app.fixture';
import inventoryMock from '../mocks/inventory.json';
type MockFixtures = {
mockInventoryApi: () => Promise<void>;
};
export const test = base.extend<MockFixtures>({
mockInventoryApi: async ({ page }, use) => {
await use(async () => {
await page.route('**/api/inventory', async route => {
await route.fulfill({
status: 200,
contentType: 'application/json',
body: JSON.stringify(inventoryMock)
});
});
});
}
});
export { expect } from './app.fixture';