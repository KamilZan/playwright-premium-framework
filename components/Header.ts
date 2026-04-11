import { Page, Locator, expect } from '@playwright/test';
export class Header {
readonly page: Page;
readonly appHeader: Locator;
readonly shoppingCartLink: Locator;
readonly menuButton: Locator;
constructor(page: Page) {
this.page = page;
// this.appHeader = page.getByRole('banner');
this.appHeader = page.getByText('Swag Labs');
this.shoppingCartLink = page.locator('.shopping_cart_link');
this.menuButton = page.getByRole('button', { name: /open menu/i });
}
async assertVisible(): Promise<void> {
await expect(this.appHeader).toBeVisible();
}
}