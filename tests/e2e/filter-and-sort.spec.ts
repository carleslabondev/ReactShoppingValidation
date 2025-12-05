import { test, expect } from '../fixtures';

test.describe('Filter products by size', () => {
  test('user can filter by size and see fewer products', async ({ productsPage }) => {
    let initialCount: number;

    await test.step('Verify initial product count', async () => {
      initialCount = await productsPage.getProductCount();
      expect(initialCount).toBeGreaterThan(0);
    });

    await test.step('Filter by size "M"', async () => {
      await productsPage.filterBySize('M');
      const filteredCount = await productsPage.getProductCount();

      // After filtering, there should still be products, but not more than before.
      expect(filteredCount).toBeGreaterThan(0);
      expect(filteredCount).toBeLessThanOrEqual(initialCount);
    });
  });
});