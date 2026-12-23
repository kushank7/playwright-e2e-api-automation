import { ERROR_MESSAGES, USERS } from '../src/data/testData';
import { expect, test } from '../src/fixtures/testFixtures';

test.describe('Authentication & Session Management', () => {
  test('standard user can sign in and reach product catalog @smoke', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard);
    await inventoryPage.assertLoaded();
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('authenticated user can sign out cleanly @smoke', async ({
    authenticatedInventory,
    loginPage,
  }) => {
    await authenticatedInventory.logout();
    await loginPage.assertOnLoginPage();
    expect(await loginPage.getCurrentPath()).toBe('/');
  });

  test('locked-out user sees access denied message @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.locked);
    await loginPage.assertErrorMessage(ERROR_MESSAGES.lockedOut);
  });

  test('invalid credentials display validation error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.invalid);
    await loginPage.assertErrorMessage(ERROR_MESSAGES.invalidCredentials);
  });

  test('empty username displays required field error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.empty);
    await loginPage.assertErrorMessage(ERROR_MESSAGES.usernameRequired);
  });

  test('missing password displays required field error @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login({ username: USERS.standard.username, password: '' });
    await loginPage.assertErrorMessage(ERROR_MESSAGES.passwordRequired);
  });

  test('unauthenticated visitor is redirected from protected route @regression', async ({
    inventoryPage,
    loginPage,
  }) => {
    await inventoryPage.goto();
    await loginPage.assertOnLoginPage();
    await loginPage.assertErrorMessage(ERROR_MESSAGES.protectedRoute);
  });
});
