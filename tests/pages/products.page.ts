import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  readonly productCards: Locator;
  readonly productsFoundLabel: Locator;
  readonly sizesFilter: Locator;

  constructor(page: Page) {
    super(page);
    // Each product card is a div that contains an "Add to cart" button somewhere inside.
    this.productCards = page.locator('div', {
      has: page.getByRole('button', { name: /add to cart/i })
    });
    this.productsFoundLabel = page.getByText(/product\(s\) found/i);

    // Container that holds the size filters (XS, S, M, ML, L, XL, XXL).
    this.sizesFilter = page.getByText(/sizes:/i).locator('..');
  }

  async open() {
    await this.gotoHome();
    await this.waitForAppLoaded();
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async addProductToCartByIndex(index: number) {
    const card = this.productCards.nth(index);
    await expect(card).toBeVisible();

    // Explicitly pick the first "Add to cart" button inside the card.
    const addButton = card.getByRole('button', { name: /add to cart/i }).first();
    await addButton.click();
  }

  async getProductPriceByIndex(index: number): Promise<number> {
    const card = this.productCards.nth(index);
    const price = await card.getByText('$', { exact: false }).first().innerText();
    return this.parsePrice(price);
  }

  async getAllDisplayedPrices(): Promise<number[]> {
    const count = await this.productCards.count();
    const prices: number[] = [];

    for (let i = 0; i < count; i++) {
      prices.push(await this.getProductPriceByIndex(i));
    }
    return prices;
  }

  async filterBySize(size: string) {
    // Locate the "Sizes" section and click on the text label for the given size.
    // In the snapshots, each size is rendered as:
    //   generic [cursor=pointer]:
    //     checkbox "M"
    //     generic: M
    const option = this.sizesFilter
      .getByText(new RegExp(`^${size}$`, 'i'))
      .first();

    await option.click();
  }

  private parsePrice(raw: string): number {
    const cleaned = raw.replace(/[^0-9.,]/g, '').replace(',', '.');
    return Number(cleaned);
  }
}