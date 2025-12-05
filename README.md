# React Shopping Cart - Playwright E2E Tests

This project contains automated end-to-end tests for the sample app:

> https://react-shopping-cart-67954.firebaseapp.com/

The tests are written using **Playwright Test** with **TypeScript** and follow the **Page Object Model (POM)** pattern for maintainability.

## Structure

- `playwright.config.ts` – Global Playwright configuration (baseURL, reporters, retries, screenshots, video, trace, parallel projects).
- `tests/fixtures.ts` – Custom fixtures that provide page objects (`productsPage`, `cartPage`) to tests.
- `tests/pages/` – Page Object Model classes:
  - `base.page.ts` – Base page with common navigation & wait helpers.
  - `products.page.ts` – Product listing, filters, and sorting.
  - `cart.page.ts` – Cart interactions, subtotal, and checkout.
- `tests/e2e/` – End-to-end test scenarios:
  - `add-to-cart.spec.ts` – Adds two products, validates cart count and subtotal, and triggers checkout.
  - `filter-and-sort.spec.ts` – Filters by size and validates sorting by price (lowest to highest).

## Features & Best Practices

- **Page Object Model (POM)** for reusability and cleaner test code.
- **Playwright fixtures** to share setup and page objects across tests.
- **Parallel execution** across Chromium, Firefox, and WebKit.
- **Artifacts for debugging**:
  - Screenshots: `only-on-failure`
  - Video: `retain-on-failure`
  - Trace: `on-first-retry`
- **Error handling & reporting**:
  - Retries in CI
  - Action & navigation timeouts
  - Structured `test.step` blocks for clearer HTML reports

## Getting Started

1. Install dependencies and browsers:
   ```bash
   npm install
   npx playwright install
   ```

2. Run tests headless (all browsers, in parallel):
   ```bash
   npm test
   ```

3. Run tests headed (good for demo):
   ```bash
   npm run test:headed
   ```

4. Open the HTML report:
   ```bash
   npm run test:report
   ```