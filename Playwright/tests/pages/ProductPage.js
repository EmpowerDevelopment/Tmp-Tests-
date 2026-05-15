const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput    = page.locator('input[placeholder="Search..."]').first();
    this.printSheetBtn  = page.locator('button, .btn').filter({ hasText: /print sheet music|print songbook/i });
    this.addToCartBtn   = page.locator('.btn-cart:not(.addtolist)');
    this.cartCount      = page.locator('.cart-count');
  }

  async search(term) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async clickFirstResult() {
    await this.page.locator('.product_img_card').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectPrintSheetMusic() {
    await this.printSheetBtn.first().click();
  }

  async addToCart() {
    const before = parseInt(await this.cartCount.textContent().catch(() => '0'), 10);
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

  async addChildProductToCart(index) {
    const childBtns = this.page.locator('.btn-cart-child-product');
    await childBtns.first().waitFor({ state: 'visible', timeout: 30000 });
    const before = parseInt(await this.cartCount.textContent().catch(() => '0'), 10);
    await childBtns.nth(index).click();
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

module.exports = { ProductPage };
