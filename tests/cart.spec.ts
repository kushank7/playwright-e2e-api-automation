import { PRODUCTS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/testFixtures';

test.describe('Shopping Cart Lifecycle', () => {
  test('user can add multiple products and view them in cart @smoke', async ({
    authenticatedInventory,
    cartPage,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.backpack);
    await authenticatedInventory.addToCart(PRODUCTS.bikeLight);

    expect(await authenticatedInventory.header.getCartCount()).toBe(2);

    await authenticatedInventory.header.openCart();
    await cartPage.assertLoaded();

    const items = await cartPage.getItemNames();
    expect(items).toEqual([PRODUCTS.backpack, PRODUCTS.bikeLight]);
  });

  test('removing an item updates cart badge and item list @regression', async ({
    authenticatedInventory,
    cartPage,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.backpack);
    await authenticatedInventory.addToCart(PRODUCTS.onesie);
    await authenticatedInventory.header.openCart();
    await cartPage.assertLoaded();

    await cartPage.removeItem(PRODUCTS.backpack);
    expect(await cartPage.header.getCartCount()).toBe(1);
    expect(await cartPage.getItemNames()).toEqual([PRODUCTS.onesie]);
  });

  test('cart state persists across page reloads and navigation @regression', async ({
    authenticatedInventory,
    cartPage,
    page,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.boltTShirt);
    await page.reload();
    await authenticatedInventory.assertLoaded();

    expect(await authenticatedInventory.header.getCartCount()).toBe(1);
    await authenticatedInventory.header.openCart();
    await cartPage.assertLoaded();
    expect(await cartPage.getItemNames()).toEqual([PRODUCTS.boltTShirt]);

    await cartPage.continueShopping();
    await authenticatedInventory.assertLoaded();
    expect(await authenticatedInventory.header.getCartCount()).toBe(1);
  });

  test('reset app state clears shopping cart badge @regression', async ({
    authenticatedInventory,
  }) => {
    await authenticatedInventory.addToCart(PRODUCTS.backpack);
    await authenticatedInventory.addToCart(PRODUCTS.redTShirt);
    expect(await authenticatedInventory.header.getCartCount()).toBe(2);

    await authenticatedInventory.resetAppState();
    expect(await authenticatedInventory.header.getCartCount()).toBe(0);
  });
});
