const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { ProductPage } = require('./pages/ProductPage');
const { ProductListPage } = require('./pages/ProductListPage');
const { ConfirmationPage } = require('./pages/ConfirmationPage');

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('jacobgreen', 'Abcd@1234');
});

test('search products and add 2 child products to cart', async ({ page }) => {
  const productPage = new ProductPage(page);

  // First product — add first child product
  await productPage.search("KOL B'SEDER FOR CHOIR");
  await productPage.clickFirstResult();
  console.log("Waiting for child products to load...");
  await productPage.addChildProductToCart(0);
  console.log("Added child product 1 from KOL B'SEDER FOR CHOIR");

  // Second product — add first child product
  await productPage.search('ELANA ARIAN ANTHOLOGY');
  await productPage.clickFirstResult();
  console.log("Waiting for child products to load...");
  await productPage.addChildProductToCart(0);
  console.log('Added child product 1 from ELANA ARIAN ANTHOLOGY');

  await expect(productPage.cartCount).toHaveText('2');

  // Checkout flow
  const productList = new ProductListPage(page);
  await productList.viewCart();
  await productList.proceedToCheckout();
  await productList.confirmOrder();

  const confirmationPage = new ConfirmationPage(page);
  await confirmationPage.waitForOrderComplete();
  console.log('Order confirmed successfully');

  await page.pause();
});
