 class ProductsPage {
    constructor(page) {
      this.page = page;
      this.products = page.locator('.inventory-item');
      this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
      this.cartBadge = page.locator('.shopping_cart_badge');
      this.cartLink = page.locator('.shopping_cart_link');
    }
  
    async addToCart(index) {
      await this.addToCartButtons.nth(index).click();
    }
  
    async getCartCount() {
      const text = await this.cartBadge.textContent();
      return parseInt(text);
    }
  
    async goToCart() {
      await this.cartLink.click();
    }
  
    async verifyProduct(name) {
      await this.page.getByText(name).waitFor({ state: 'visible' });
    }
  }
  module.exports = ProductsPage;