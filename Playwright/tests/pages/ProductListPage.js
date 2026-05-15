const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProductListPage extends BasePage {
  constructor(page) {
    super(page);
    this.productCards = page.locator('.product-wrap').filter({ has: page.locator('.btn-product.btn-cart') });
    this.cartCount = page.locator('.cart-count');
  }

  async navigate() {
    await this.page.goto('/ProductList');
  }

  async addToCart(index) {
    const card = this.productCards.nth(index);
    const btn = card.locator('.btn-product.btn-cart');
    await card.hover();
    await btn.waitFor({ state: 'visible' });
    await btn.click();
  }

  async getCartCount() {
    return parseInt(await this.cartCount.textContent(), 10);
  }

  async viewCart() {
    await this.page.locator('.cart-toggle').click();
    await this.page.locator('.cart-action a[href="/ShoppingCart"]').first().click();
  }

  async proceedToCheckout() {
    const btn = this.page.locator('.btn-checkout');
    await btn.scrollIntoViewIfNeeded();
    // Wait for the loading state to clear before clicking
    await expect(btn).not.toContainText(/loading/i, { timeout: 30000 });
    await btn.click();
    await this.page.waitForURL(/Checkout/, { timeout: 30000 });
  }

  async confirmOrder() {
    // const existingPayment = this.page.locator('input[name="paymentCard"]').first();
    // if (await existingPayment.count() > 0) {
    //   await existingPayment.check({ force: true });
    // }

    // Click the label to trigger Angular's ngModel update on termsAndConditions
    const termsLabel = this.page.locator('label[for="terms-condition"]');
    await termsLabel.scrollIntoViewIfNeeded();
    await termsLabel.click();

    const orderBtn = this.page.getByRole('button', { name: /confirm order|place order/i });
    await expect(orderBtn).not.toBeDisabled({ timeout: 10000 });
    await orderBtn.scrollIntoViewIfNeeded();
    await orderBtn.dispatchEvent('click');
    console.log('✔ Confirm Order clicked — navigating to Confirmation page...');
    await this.page.waitForURL(/Confirmation/, { timeout: 60000 });
    await this.page.waitForLoadState('networkidle');
  }


}

module.exports = { ProductListPage };
