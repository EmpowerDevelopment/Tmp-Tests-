const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { ProductPage } = require('./pages/ProductPage');
const { ProductListPage } = require('./pages/ProductListPage');
const { ConfirmationPage } = require('./pages/ConfirmationPage');

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('jacobgreen', 'Abcd@1234');
});

test('search and add print sheet music to cart', async ({ page }) => {
  const productPage = new ProductPage(page);

  // First product
  await productPage.search("KOL B'SEDER FOR CHOIR");
  await productPage.clickFirstResult();
  await productPage.selectPrintSheetMusic();
  await productPage.addToCart();
  console.log("Added Print Sheet Music: KOL B'SEDER FOR CHOIR");

  // Second product
  await productPage.search('ELANA ARIAN ANTHOLOGY');
  await productPage.clickFirstResult();
  await productPage.selectPrintSheetMusic();
  await productPage.addToCart();
  console.log('Added Print Sheet Music: ELANA ARIAN ANTHOLOGY');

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
