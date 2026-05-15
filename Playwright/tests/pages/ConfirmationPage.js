const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
    this.thankYouMessage = page.getByText('Your order has been placed');
    this.orderNumber = page.locator('text=ORDER NUMBER');
  }

  async waitForOrderComplete() {
    await this.page.waitForURL(/Confirmation/, { timeout: 60000 });
    await this.page.waitForLoadState('networkidle');

    // Confirmation page also has a PLACE ORDER button — click it to finalize
    const placeOrderBtn = this.page.getByRole('button', { name: /place order/i });
    if (await placeOrderBtn.count() > 0) {
      const termsLabel = this.page.locator('label[for="terms-condition"]');
      if (await termsLabel.count() > 0) {
        const checkbox = this.page.locator('#terms-condition');
        const isChecked = await checkbox.isChecked().catch(() => false);
        if (!isChecked) await termsLabel.click();
      }
      await placeOrderBtn.scrollIntoViewIfNeeded();
      await placeOrderBtn.dispatchEvent('click');
      console.log('✔ Final Place Order clicked on Confirmation page');
    }

    await expect(this.thankYouMessage).toBeVisible({ timeout: 60000 });
    await expect(this.orderNumber).toBeVisible({ timeout: 60000 });
    console.log('✔ Order complete — order number confirmed on screen');
  }
}

module.exports = { ConfirmationPage };
