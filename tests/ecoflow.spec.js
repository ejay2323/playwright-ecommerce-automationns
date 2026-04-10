const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../env/.env') });

const { test, expect } = require("@playwright/test");
const  LoginPage  = require("../pages/LoginPage.js");
const  ProductsPage  = require("../pages/ProductsPage.js");
const  CartPage  = require("../pages/CartPage.js");
const  CheckoutPage  = require("../pages/CheckoutPage.js");


test.describe("🛒 E-Commerce Full Flow @e2e @regression", () => {
  
  let loginPage, productsPage, cartPage, checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === "failed") {
      await page.screenshot({ 
        path: `screenshots/${testInfo.title.replace(/\s+/g, "-")}.png`,
        fullPage: true 
      });
    }
  });

  test("Complete purchase from login to success @smoke @e2e", async ({ page }) => {
    console.log("🧪 Test 1: Complete purchase flow...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    await loginPage.isLoggedIn();

    await productsPage.addToCart(0);
    await productsPage.addToCart(1);
    
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(2);

    await productsPage.goToCart();
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBe(2);

    await cartPage.checkout();
    await checkoutPage.fillShippingInfo(
      process.env.FIRST_NAME,
      process.env.LAST_NAME,
      process.env.POSTAL_CODE
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.isSuccess();
    
    console.log("✅ Order completed successfully");
  });

  test("Login and verify products visible @smoke @auth", async ({ page }) => {
    console.log("🧪 Test 2: Login and verify products...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    
    await productsPage.verifyProduct("Sauce Labs Backpack");
    await productsPage.verifyProduct("Sauce Labs Bike Light");
    
    console.log("✅ Products verified");
  });

  test("Login and verify products visible @smoke @auth", async ({ page }) => {
    console.log("🧪 Test 2: Login and verify products...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    
    await productsPage.verifyProduct("Sauce Labs Backpack");
    await productsPage.verifyProduct("Sauce Labs Bike Light");
    
    console.log("✅ Products verified");
  });


  test("Add single item and checkout @regression @cart", async ({ page }) => {
    console.log("🧪 Test 3: Single item checkout...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    
    await productsPage.addToCart(0);
    
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(1);
    
    await productsPage.goToCart();
    await cartPage.checkout();
    
    await checkoutPage.fillShippingInfo(
      process.env.FIRST_NAME,
      process.env.LAST_NAME,
      process.env.POSTAL_CODE
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    
    await checkoutPage.isSuccess();
    
    console.log("✅ Single item checkout successful");
  });

  test("Cart persists during navigation @regression @cart", async ({ page }) => {
    console.log("🧪 Test 4: Cart persistence...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    
    await productsPage.addToCart(0);
    await productsPage.addToCart(1);
    
    await productsPage.goToCart();
    await page.locator(".title").click();
    
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(2);
    
    console.log("✅ Cart persistence verified");
  });

  test.only("Logout after completing purchase @regression @auth", async ({ page }) => {
    console.log("🧪 Test 5: Logout after purchase...");

    await loginPage.goto();
    await loginPage.login(process.env.USERNAMES, process.env.PASSWORDS);
    await productsPage.addToCart(0);
    await productsPage.goToCart();
    await cartPage.checkout();
    
    await checkoutPage.fillShippingInfo(
      process.env.FIRST_NAME,
      process.env.LAST_NAME,
      process.env.POSTAL_CODE
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    
    await page.locator("#react-burger-menu-btn").click();
    await page.locator("#logout_sidebar_link").click();
    
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.usernameInput).toBeVisible();
    
    console.log("✅ Logout after purchase verified");
  });
});