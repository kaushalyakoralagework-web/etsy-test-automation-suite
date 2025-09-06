# Etsy Playwright Test Automation Suite

[![Playwright Tests](https://img.shields.io/badge/Playwright-Tested-brightgreen)](https://playwright.dev/)

## Overview
This project contains end-to-end automated tests for **Etsy** using **Playwright + TypeScript**.  
It covers core user flows including search, product browsing, cart management, and checkout.  
Tests follow the **Page Object Model (POM)** design pattern for maintainability and scalability.

---

## Project Structure

# Etsy Playwright Test Automation Suite

[![Playwright Tests](https://img.shields.io/badge/Playwright-Tested-brightgreen)](https://playwright.dev/)

## Overview
This project contains end-to-end automated tests for **Etsy** using **Playwright + TypeScript**.  
It covers core user flows including search, product browsing, cart management, and checkout.  
Tests follow the **Page Object Model (POM)** design pattern for maintainability and scalability.

---

## Project Structure

etsy-playwright-tests/ ┣ 📂 tests # All test files ┣ 📂 pages # Page Objects ┣ 📂 fixtures # Test data ┣ 📂 utils # Helper functions ┣ 📂 reports # Test reports ┣ 📄 playwright.config.ts ┣ 📄 package.json ┣ 📄 README.md


---

## E2E Test Cases

1. **Home Page Load** – Verify homepage loads with all main elements.  
2. **Search for an Item** – Test search functionality with keywords.  
3. **Filter Search Results** – Apply filters and verify results.  
4. **Sort Search Results** – Verify sorting options (price, rating).  
5. **View Product Details** – Check product title, images, price, description.  
6. **Add Item to Cart** – Add item and verify cart details.  
7. **Remove Item from Cart** – Remove item and verify cart is updated.  
8. **Sign Up / Registration Flow** – Verify user can create an account.  
9. **Login and Logout** – Verify login with valid credentials and logout.  
10. **Checkout Process** – Complete purchase flow using test data.

> ⚠️ Note: Registration and checkout tests should use **sandbox/test accounts** to avoid affecting real Etsy data.

---

## Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-url>
cd etsy-playwright-tests
