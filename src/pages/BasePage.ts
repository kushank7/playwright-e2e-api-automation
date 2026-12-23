import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getCurrentPath(): Promise<string> {
    const url = new URL(this.page.url());
    return url.pathname;
  }

  async hasHorizontalOverflow(): Promise<boolean> {
    return this.page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
  }

  protected findItemCardByExactName(itemsLocator: Locator, productName: string): Locator {
    const escaped = productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return itemsLocator.filter({
      has: this.page.getByTestId('inventory-item-name').filter({
        hasText: new RegExp(`^${escaped}$`),
      }),
    });
  }
}
