const { BasePage } = require('./BasePage');

class GiftCardPage extends BasePage {
  constructor(page) {
    super(page);
    this.toField      = page.locator('input[placeholder="Enter an email for the recipient"]');
    this.fromField    = page.locator('input[placeholder="Your Name"]');
    this.messageField = page.locator('textarea[placeholder="Add a Message (optional)"]');
    this.addToCartBtn = page.locator('button').filter({ hasText: /add to cart/i });
  }

  async navigate() {
    await this.page.goto('/Account/PurchaseGiftCard');
  }

  async selectPresetAmount(amount) {
    await this.page.locator(`button, span`).filter({ hasText: `$${amount}` }).first().click();
  }

  async enterCustomAmount(amount) {
    const customInput = this.page.locator('input[placeholder="Enter amount"]');
    await customInput.click();
    await customInput.fill(String(amount));
  }

  async fillRecipientDetails({ to, from, message }) {
    await this.toField.fill(to);
    await this.fromField.fill(from);
    await this.messageField.fill(message);
  }

  async addToCart() {
    const cartCount = this.page.locator('.cart-count');
    const before = parseInt(await cartCount.textContent().catch(() => '0'), 10);
    await this.addToCartBtn.click();
    await this.page.waitForFunction(
      (prev) => {
        const el = document.querySelector('.cart-count');
        return el && parseInt(el.textContent, 10) > prev;
      },
      before,
      { timeout: 30000 }
    );
  }
}

module.exports = { GiftCardPage };
