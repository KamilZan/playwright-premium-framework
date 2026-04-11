import { Page, Locator, expect } from '@playwright/test';
export class CartBadge {
readonly badge: Locator;
constructor(page: Page) {
this.badge = page.locator('.shopping_cart_badge');
}
async assertCount(count: number): Promise<void> {
await expect(this.badge).toHaveText(String(count));
}
}