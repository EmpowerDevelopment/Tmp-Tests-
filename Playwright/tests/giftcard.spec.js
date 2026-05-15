const { test, expect } = require('@playwright/test');
const { GiftCardPage } = require('./pages/GiftCardPage');
const { LoginPage } = require('./pages/LoginPage');
const { ProductListPage } = require('./pages/ProductListPage');
const { ConfirmationPage } = require('./pages/ConfirmationPage');

const RECIPIENT = { to: 'random@gmail.com', from: 'noone', message: 'no message' };

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('jacobgreen', 'Abcd@1234');
});

test('purchase 2 gift cards and complete checkout', async ({ page }) => {
  const giftCard = new GiftCardPage(page);
  await giftCard.navigate();

  // First gift card — preset $108
  await giftCard.selectPresetAmount(108);
  await giftCard.fillRecipientDetails(RECIPIENT);
  await giftCard.addToCart();
  console.log('First gift card ($108) added to cart');

  await giftCard.navigate();

  // Second gift card — custom $35
  await giftCard.enterCustomAmount(35);
  await giftCard.fillRecipientDetails(RECIPIENT);
  await giftCard.addToCart();
  console.log('Second gift card ($35) added to cart');

  // Checkout flow
  const productList = new ProductListPage(page);
  await productList.viewCart();
  await productList.proceedToCheckout();
  await productList.confirmOrder();
  console.log('Order placed — waiting for confirmation...');

  const confirmationPage = new ConfirmationPage(page);
  await confirmationPage.waitForOrderComplete();
  console.log('Order confirmed successfully');

  await page.pause();
});
