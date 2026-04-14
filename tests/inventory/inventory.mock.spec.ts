import { test, expect } from '../../fixtures/api-mocks.fixture';
import { tags } from '../../utils/tags';

test.describe('Inventory API mock', () => {
  test(`${tags.regression} should return mocked inventory payload`, async ({ page, mockInventoryApi, baseURL }) => {
    await mockInventoryApi();

    await page.goto(baseURL || 'https://www.saucedemo.com');

    const responseBody = await page.evaluate(async () => {
      const response = await fetch('/api/inventory');
      return response.json();
    });

    expect(responseBody).toEqual({
      items: [
        {
          id: 1,
          name: 'Sauce Labs Backpack',
          price: '$29.99'
        },
        {
          id: 2,
          name: 'Sauce Labs Bike Light',
          price: '$9.99'
        }
      ]
    });
  });
});