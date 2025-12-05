import { Page, expect } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoHome() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async waitForAppLoaded() {
    // Wait until the product list is rendered
    await expect(
      this.page.getByText(/product\(s\) found/i)
    ).toBeVisible();
  }
}