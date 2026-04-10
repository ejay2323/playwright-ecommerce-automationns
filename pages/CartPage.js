 class CartPage {
    constructor(page) {
      this.page = page;
      this.cartItems = page.locator('.cart_item');
      this.checkoutButton = page.locator('[data-test="checkout"]');
      this.removeButtons = page.locator('[data-test="remove"]');
    }
  
    async getItemCount() {
      return this.cartItems.count();
    }
  
    async checkout() {
      await this.checkoutButton.click();
    }
  
    async removeItem(index) {
      await this.removeButtons.nth(index).click();
    }
  }
  module.exports = CartPage;