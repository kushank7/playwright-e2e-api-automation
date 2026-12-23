import { CHECKOUT_CUSTOMER, PRODUCTS, USERS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/testFixtures';

test.describe('Responsive Layout & Mobile Flow', () => {
  test('login, catalog, and full checkout render without horizontal overflow @smoke @responsive', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutCompletePage,
  }) => {
    await loginPage.goto();
    await loginPage.assertOnLoginPage();
    expect(await loginPage.hasHorizontalOverflow()).toBe(false);

    await loginPage.login(USERS.standard);
    await inventoryPage.assertLoaded();
    expect(await inventoryPage.hasHorizontalOverflow()).toBe(false);

    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.assertLoaded();
    expect(await cartPage.hasHorizontalOverflow()).toBe(false);

    await cartPage.proceedToCheckout();
    await checkoutPage.assertOnInformationStep();
    expect(await checkoutPage.hasHorizontalOverflow()).toBe(false);

    await checkoutPage.submitCustomerInfo(CHECKOUT_CUSTOMER);
    await checkoutPage.assertOnOverviewStep();
    expect(await checkoutPage.hasHorizontalOverflow()).toBe(false);

    await checkoutPage.finishOrder();
    await checkoutCompletePage.assertOrderConfirmed();
    expect(await checkoutCompletePage.hasHorizontalOverflow()).toBe(false);
  });
});
