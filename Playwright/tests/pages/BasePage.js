class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(path = '') {
    await this.page.goto(path);
  }

  async getTitle() {
    return this.page.title();
  }

  async waitForSelector(selector, options = {}) {
    return this.page.waitForSelector(selector, options);
  }
}

module.exports = { BasePage };
