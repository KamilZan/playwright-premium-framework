import { Page, Locator, expect } from '@playwright/test';
import { Header } from '../components/Header';
export class InventoryPage {
readonly page: Page;
readonly title: Locator;
readonly inventoryItems: Locator;
readonly header: Header;
constructor(page: Page) {
this.page = page;
this.title = page.getByText('Products');
this.inventoryItems = page.locator('.inventory_item');
this.header = new Header(page);
}
async assertLoaded(): Promise<void> {
await expect(this.title).toBeVisible();
await expect(this.inventoryItems.first()).toBeVisible();
await this.header.assertVisible();
}
async assertProductVisible(productName: string): Promise<void> {
await expect(this.page.getByText(productName)).toBeVisible();
}
}