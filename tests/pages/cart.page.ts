import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly cartToggleButton: Locator;
  readonly subtotalValue: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    // Find the "Products in cart quantity" label and go up to its parent button.
    const quantityLabel = page.getByText(/products in cart quantity/i).first();
    this.cartToggleButton = quantityLabel.locator('..');

    // Subtotal text only appears inside the floating cart
    this.subtotalValue = page
      .getByText(/subtotal/i)
      .locator('..')
      .getByText('$', { exact: false })
      .first();

    this.checkoutButton = page.getByRole('button', { name: /checkout/i });
  }

  async openCart() {
    if (await this.cartToggleButton.count()) {
      await this.cartToggleButton.click();
    }
  }

  async getCartItemsCount(): Promise<number> {
    const text = await this.cartToggleButton.innerText().catch(() => '');
    const match = text.match(/\d+/);
    return match ? Number(match[0]) : 0;
  }

  async getSubtotal(): Promise<number> {
    const priceText = await this.subtotalValue.innerText();
    const cleaned = priceText.replace(/[^0-9.,]/g, '').replace(',', '.');
    return Number(cleaned);
  }

  async removeFirstItemIfAny() {
    // No stable cart row selector exposed in the app, so left as a no-op.
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async expectCartCount(expected: number) {
    await expect
      .poll(async () => (await this.getCartItemsCount()))
      .toBe(expected);
  }
}