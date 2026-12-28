import { expect, test, type Page } from "@playwright/test";

async function signIn(page: Page, email: string) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: "Sign in" }).click();
}

test("search is kept in the URL", async ({ page }) => {
  await page.goto("/products");
  await page.getByLabel("Search products").fill("nothing like this");

  await expect(page).toHaveURL(/search=nothing/);
  await expect(page.getByText("No products found")).toBeVisible();
});

test("an unknown product is a real 404", async ({ page }) => {
  const response = await page.goto("/products/does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Product not found" })).toBeVisible();
});

test("guests are sent to sign in", async ({ page }) => {
  await page.goto("/checkout");

  await expect(page).toHaveURL(/\/login\?returnUrl=%2Fcheckout/);
});

test("customer buys a product with cash on delivery", async ({ page }) => {
  await page.goto("/login?returnUrl=/products/test-speaker");
  await signIn(page, "customer@test.dev");

  // A double-click must add only one.
  await page.getByRole("button", { name: "Add to cart", exact: true }).dblclick();
  await expect(page.getByRole("link", { name: "Cart, 1 items" })).toBeVisible();

  await page.goto("/checkout");
  await page.getByLabel("Full name").fill("Asha Patil");
  await page.getByLabel("Phone", { exact: true }).fill("9999999999");
  await page.getByLabel("Address line 1").fill("1 Main Road");
  await page.getByLabel("City").fill("Pune");
  await page.getByLabel("State").fill("Maharashtra");
  await page.getByLabel("PIN code").fill("411001");
  await page.getByLabel("Country").fill("India");
  await page.getByRole("button", { name: "Save address" }).click();

  await page.getByRole("button", { name: /place order/i }).dblclick();

  await expect(page.getByRole("heading", { name: "Order ORD-1" })).toBeVisible();
  await expect(page.getByText("Order placed. Pay in cash")).toBeVisible();
});

test("add buttons work when the product list arrives late", async ({ page }) => {
  await page.goto("/login");
  await signIn(page, "customer@test.dev");
  await expect(page.getByRole("button", { name: "Account menu" })).toBeVisible();

  // A new price each run, so Next.js cannot answer from its cache.
  await page.goto(`/products?maxPrice=${Date.now()}`);

  await expect(page.getByRole("button", { name: "Add Test Speaker to cart" })).toBeEnabled();
});

test("customer cannot open the admin area", async ({ page }) => {
  await page.goto("/login?returnUrl=/admin");
  await signIn(page, "customer@test.dev");

  await expect(page.getByText("You do not have access to the admin area.")).toBeVisible();
});

test("admin sees the dashboard", async ({ page }) => {
  await page.goto("/login?returnUrl=/admin");
  await signIn(page, "admin@test.dev");

  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Pending\s*0/ })).toBeVisible();
});