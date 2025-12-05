import { test, expect } from '../fixtures';

test.describe('Add to cart and subtotal', () => {
  test('user can add two products and see a non-zero subtotal', async ({ productsPage, cartPage }) => {
    await test.step('Verify product list is loaded', async () => {
      const count = await productsPage.getProductCount();
      expect(count).toBeGreaterThan(0);
    });

    let firstPrice: number;
    let secondPrice: number;

    await test.step('Add first product to cart', async () => {
      firstPrice = await productsPage.getProductPriceByIndex(0);
      await productsPage.addProductToCartByIndex(0);
    });

    await test.step('Add second product to cart', async () => {
      secondPrice = await productsPage.getProductPriceByIndex(1);
      await productsPage.addProductToCartByIndex(1);
    });

    await test.step('Verify subtotal is greater than zero', async () => {
      const subtotal = await cartPage.getSubtotal();
      expect(subtotal).toBeGreaterThan(0);
    });

    await test.step('Attempt checkout to validate flow does not error', async () => {
      await cartPage.checkout();
    });
  });
});