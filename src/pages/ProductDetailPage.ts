import { expect, Locator, Page } from '@playwright/test';
import { parsePrice } from '../utils/priceUtils';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class ProductDetailPage extends BasePage {
  readonly header: HeaderComponent;
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.productName = page.getByTestId('inventory-item-name');
    this.productDescription = page.getByTestId('inventory-item-desc');
    this.productPrice = page.getByTestId('inventory-item-price');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  async assertProductVisible(expectedName: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory-item\.html\?id=\d+/);
    await expect(this.backToProductsButton).toBeVisible();
    await expect(this.productName).toHaveText(expectedName);
    await expect(this.productDescription).not.toBeEmpty();
  }

  async getPrice(): Promise<number> {
    const raw = (await this.productPrice.textContent()) ?? '0';
    return parsePrice(raw);
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
