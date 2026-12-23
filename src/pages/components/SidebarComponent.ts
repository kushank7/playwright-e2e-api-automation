import { Locator, Page } from '@playwright/test';

export class SidebarComponent {
  readonly logoutButton: Locator;
  readonly resetAppStateButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.resetAppStateButton = page.getByRole('button', { name: 'Reset App State' });
    this.closeButton = page.getByRole('button', { name: 'Close Menu' });
  }

  async logout(): Promise<void> {
    await this.logoutButton.waitFor({ state: 'visible' });
    await this.logoutButton.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetAppStateButton.waitFor({ state: 'visible' });
    await this.resetAppStateButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.logoutButton.waitFor({ state: 'hidden' });
  }
}
