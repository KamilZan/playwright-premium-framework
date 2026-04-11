import { test } from '../../fixtures/app.fixture';
import { users, products } from '../../utils/test-data';
import { tags } from '../../utils/tags';
test.describe('Inventory', () => {
test(`${tags.smoke} should display selected product after login`, async ({
loginPage, inventoryPage }) => {
await loginPage.goto();
await loginPage.login(users.standard.username, users.standard.password);
await inventoryPage.assertLoaded();
await inventoryPage.assertProductVisible(products.backpack);
});
});