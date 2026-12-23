import { PRODUCTS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/testFixtures';

test.describe('Product Catalog & Sorting', () => {
  test('catalog displays complete product metadata @smoke', async ({ authenticatedInventory }) => {
    const products = await authenticatedInventory.getAllProducts();
    expect(products).toHaveLength(6);

    for (const product of products) {
      expect(product.name.length).toBeGreaterThan(0);
      expect(product.description.length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0);
    }
  });

  test('sort products alphabetically (A to Z and Z to A) @regression', async ({
    authenticatedInventory,
  }) => {
    await authenticatedInventory.sortBy('az');
    const namesAsc = await authenticatedInventory.getProductNames();
    expect(namesAsc).toEqual([...namesAsc].sort((a, b) => a.localeCompare(b)));

    await authenticatedInventory.sortBy('za');
    const namesDesc = await authenticatedInventory.getProductNames();
    expect(namesDesc).toEqual([...namesDesc].sort((a, b) => b.localeCompare(a)));
  });

  test('sort products by price (low to high and high to low) @regression', async ({
    authenticatedInventory,
  }) => {
    await authenticatedInventory.sortBy('lohi');
    const pricesAsc = await authenticatedInventory.getProductPrices();
    expect(pricesAsc).toEqual([...pricesAsc].sort((a, b) => a - b));

    await authenticatedInventory.sortBy('hilo');
    const pricesDesc = await authenticatedInventory.getProductPrices();
    expect(pricesDesc).toEqual([...pricesDesc].sort((a, b) => b - a));
  });

  test('product detail page reflects catalog item and syncs cart state @regression', async ({
    authenticatedInventory,
    productDetailPage,
  }) => {
    const catalogPrice = await authenticatedInventory.getProductPrice(PRODUCTS.fleeceJacket);
    await authenticatedInventory.openProductDetails(PRODUCTS.fleeceJacket);
    await productDetailPage.assertProductVisible(PRODUCTS.fleeceJacket);

    const detailPrice = await productDetailPage.getPrice();
    expect(detailPrice).toBe(catalogPrice);

    await productDetailPage.addToCart();
    expect(await productDetailPage.header.getCartCount()).toBe(1);

    await productDetailPage.backToProducts();
    await authenticatedInventory.assertLoaded();
    expect(await authenticatedInventory.header.getCartCount()).toBe(1);
    await expect(
      authenticatedInventory.getProductCard(PRODUCTS.fleeceJacket).getByRole('button', {
        name: 'Remove',
      }),
    ).toBeVisible();
  });
});
