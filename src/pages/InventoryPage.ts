import { expect, Locator, Page } from '@playwright/test';
import { ProductSummary, SortOption } from '../data/types';
import { parsePrice } from '../utils/priceUtils';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';
import { SidebarComponent } from './components/SidebarComponent';

export class InventoryPage extends BasePage {
  readonly header: HeaderComponent;
  readonly sidebar: SidebarComponent;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.sidebar = new SidebarComponent(page);
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.inventoryItems = page.getByTestId('inventory-item');
  }

  async goto(): Promise<void> {
    await this.navigate('/inventory.html');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.header.pageTitle).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  getProductCard(productName: string): Locator {
    return this.findItemCardByExactName(this.inventoryItems, productName);
  }

  async getProductPrice(productName: string): Promise<number> {
    const card = this.getProductCard(productName);
    const priceText = (await card.getByTestId('inventory-item-price').textContent()) ?? '';
    return parsePrice(priceText);
  }

  async addToCart(productName: string): Promise<void> {
    const card = this.getProductCard(productName);
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openProductDetails(productName: string): Promise<void> {
    const card = this.getProductCard(productName);
    await card.getByTestId('inventory-item-name').click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return (await this.page.getByTestId('inventory-item-name').allTextContents()).map((name) =>
      name.trim(),
    );
  }

  async getProductPrices(): Promise<number[]> {
    const rawPrices = await this.page.getByTestId('inventory-item-price').allTextContents();
    return rawPrices.map(parsePrice);
  }

  async getAllProducts(): Promise<ProductSummary[]> {
    const count = await this.inventoryItems.count();
    const products: ProductSummary[] = [];

    for (let i = 0; i < count; i++) {
      const item = this.inventoryItems.nth(i);
      const name = (await item.getByTestId('inventory-item-name').textContent())?.trim() ?? '';
      const description =
        (await item.getByTestId('inventory-item-desc').textContent())?.trim() ?? '';
      const priceText = (await item.getByTestId('inventory-item-price').textContent()) ?? '0';

      products.push({
        name,
        description,
        price: parsePrice(priceText),
      });
    }

    return products;
  }

  async logout(): Promise<void> {
    await this.header.openMenu();
    await this.sidebar.logout();
  }

  async resetAppState(): Promise<void> {
    await this.header.openMenu();
    await this.sidebar.resetAppState();
    await this.sidebar.close();
  }
}
