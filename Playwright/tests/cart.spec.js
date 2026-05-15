const { test, expect } = require('@playwright/test');
const { ProductListPage } = require('./pages/ProductListPage');
const { LoginPage } = require('./pages/LoginPage');
const { ConfirmationPage } = require('./pages/ConfirmationPage');

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('jacobgreen', 'Abcd@1234');
});

test('add 2 products to cart from product list', async ({ page }) => {
  const productList = new ProductListPage(page);
  await productList.navigate();

  await expect(productList.productCards.first()).toBeVisible();

  await productList.addToCart(0);
  await expect(productList.cartCount).toHaveText('1');

  await productList.addToCart(1);
  await expect(productList.cartCount).toHaveText('2');

  await productList.viewCart();
  await productList.proceedToCheckout();
  await productList.confirmOrder();

  const confirmationPage = new ConfirmationPage(page);
  await confirmationPage.waitForOrderComplete();
});
