import { CHECKOUT_CUSTOMER, ERROR_MESSAGES, PRODUCTS, TAX_RATE } from '../src/data/testData';
import { expect, test } from '../src/fixtures/testFixtures';
import { roundCurrency } from '../src/utils/priceUtils';

test.describe('End-to-End Checkout Flow', () => {
  test('complete multi-item checkout with accurate pricing calculations @smoke', async ({
    authenticatedInventory,
    cartPage,
    checkoutPage,
    checkoutCompletePage,
  }) => {
    const selectedProducts = [PRODUCTS.backpack, PRODUCTS.bikeLight];
    const catalog = await authenticatedInventory.getAllProducts();
    const expectedSubtotal = roundCurrency(
      catalog
        .filter((p) => selectedProducts.includes(p.name as (typeof selectedProducts)[number]))
        .reduce((sum, p) => sum + p.price, 0),
    );
    const expectedTax = roundCurrency(expectedSubtotal * TAX_RATE);
    const expectedTotal = roundCurrency(expectedSubtotal + expectedTax);

    await test.step('Add selected products to cart', async () => {
      for (const product of selectedProducts) {
        await authenticatedInventory.addToCart(product);
      }
      await authenticatedInventory.header.openCart();
      await cartPage.assertLoaded();
    });

    await test.step('Submit customer shipping information', async () => {
      await cartPage.proceedToCheckout();
      await checkoutPage.assertOnInformationStep();
      await checkoutPage.submitCustomerInfo(CHECKOUT_CUSTOMER);
    });

    await test.step('Verify checkout overview totals', async () => {
      await checkoutPage.assertOnOverviewStep();
      expect(await checkoutPage.getOverviewItemNames()).toEqual(selectedProducts);

      const summary = await checkoutPage.getSummaryTotals();
      expect(summary.subtotal).toBe(expectedSubtotal);
      expect(summary.tax).toBe(expectedTax);
      expect(summary.total).toBe(expectedTotal);
    });

    await test.step('Complete order and verify confirmation', async () => {
      await checkoutPage.finishOrder();
      await checkoutCompletePage.assertOrderConfirmed();
      expect(await checkoutCompletePage.header.getCartCount()).toBe(0);

      await checkoutCompletePage.returnHome();
      await authenticatedInventory.assertLoaded();
    });
  });

  test('checkout form validates required customer fields @regression', async ({
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.onesie);
    await authenticatedInventory.header.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.assertOnInformationStep();

    await checkoutPage.continue();
    await checkoutPage.assertErrorMessage(ERROR_MESSAGES.firstNameRequired);

    await checkoutPage.fillCustomerInfo({ firstName: CHECKOUT_CUSTOMER.firstName });
    await checkoutPage.continue();
    await checkoutPage.assertErrorMessage(ERROR_MESSAGES.lastNameRequired);

    await checkoutPage.fillCustomerInfo({ lastName: CHECKOUT_CUSTOMER.lastName });
    await checkoutPage.continue();
    await checkoutPage.assertErrorMessage(ERROR_MESSAGES.postalCodeRequired);
  });

  test('canceling checkout overview returns to catalog with cart intact @regression', async ({
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.boltTShirt);
    await authenticatedInventory.header.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.submitCustomerInfo(CHECKOUT_CUSTOMER);
    await checkoutPage.assertOnOverviewStep();

    await checkoutPage.cancel();
    await authenticatedInventory.assertLoaded();
    expect(await authenticatedInventory.header.getCartCount()).toBe(1);
  });
});
