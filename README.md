# TODO: Create README.md

# 🛒 E-Commerce Test Automation

Full end-to-end test automation suite using Playwright.

## 📋 Features

- ✅ Login/Logout automation
- ✅ Add to cart functionality
- ✅ Complete checkout flow
- ✅ Order verification
- ✅ Page Object Model (POM)
- ✅ Environment variables
- ✅ CI/CD ready

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npx playwright test

# Run smoke tests
npx playwright test --grep "@smoke"

# Run in headed mode
npx playwright test --headed

# Generate HTML report
npx playwright test --reporter=html
npx playwright show-report