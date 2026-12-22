import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { addToCart, answerCookies, mails, retailOf, simpleProduct, uniqueEmail } from "./helpers";

/** Euro-only shop delivering to 180 countries. The EUR rate is 5 days old on purpose: prices must stay in euros. */
const settingsFile = path.join(process.env.TEST_DATA_DIR!, "catalog", "settings.json");
let original = "";
test.beforeAll(() => {
  original = fs.readFileSync(settingsFile, "utf8");
  const s = JSON.parse(original);
  s.currencies = ["EUR"];
  s.fx.EUR = { ...s.fx.EUR, manual: 1.2, manualAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString() };
  fs.writeFileSync(settingsFile, JSON.stringify(s, null, 2));
});
test.afterAll(() => fs.writeFileSync(settingsFile, original));
test.beforeEach(async ({ context }) => answerCookies(context));

const product = simpleProduct(0, 10000);
const euro = (pence: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(Math.round(pence * 1.2) / 100);

test("a guest abroad: no postcode, duty notice, same delivery price, euros everywhere", async ({ page }) => {
  await addToCart(page, product.slug);
  await page.goto("/checkout");
  await expect(page.getByTestId("duties-note")).toHaveCount(0);
  const country = page.getByLabel(/Country/);
  await country.selectOption("ES");
  await expect(page.getByTestId("duties-note")).toHaveCount(0);
  await country.selectOption("AE");
  await expect(page.getByTestId("duties-note")).toBeVisible();

  const email = uniqueEmail("abroad");
  const fill = async (phone: string) => {
    await page.getByLabel("E-mail").fill(email);
    await page.getByLabel("Phone").fill(phone);
    await page.getByLabel("Full name").fill("Guest Abroad");
    await page.getByLabel("Address line 1").fill("1 Marina Walk");
    await page.getByLabel(/^City/).fill("Dubai");
    await page.getByLabel(/I have read and accept/).check();
  };
  // The chosen country survives an error.
  await fill("0501234567");
  await page.getByRole("button", { name: "Pay by Wallet" }).click();
  await expect(page.getByText(/phone number with the country code/)).toBeVisible();
  await expect(country).toHaveValue("AE");
  await expect(page.getByTestId("duties-note")).toBeVisible();
  await page.waitForTimeout(1000);
  await expect(country).toHaveValue("AE");

  await expect(page.getByTestId("checkout-total")).toHaveText(euro(retailOf(product.sourcePrice) + 1295));
  await fill("+971 50 123 4567");
  await page.getByRole("button", { name: "Pay by Wallet" }).click();
  await expect(page.getByText("Test payment page — simulation").first()).toBeVisible();
  const number = (await page.getByText(/Order PP\d+/).textContent())!.match(/PP\d+/)![0];
  await page.getByRole("button", { name: "Pay (success)" }).click();
  await expect(page.getByText(/Payment received for order/)).toBeVisible();

  await page.goto(`/orders/${number}`);
  await expect(page.locator("main")).toContainText("United Arab Emirates");
  await expect(page.locator("main")).toContainText(euro(1295));
  await expect(page.locator("main")).not.toContainText("£");
  const mail = mails().find((m) => m.to === email && m.text.includes("We have received your payment"))!;
  expect(mail.text).not.toContain("£");
  expect(mail.text).toContain("import duty");
});

test("no pounds on the shop, delivery and policy pages; the price filter works in euros", async ({ page }) => {
  for (const url of ["/", "/shop", `/product/${product.slug}`, "/faq", "/policies/shipping", "/policies/terms"]) {
    await page.goto(url);
    await expect(page.locator("body"), url).not.toContainText("£");
  }
  await expect(page.getByText(/180 countries/).first()).toBeVisible();
  await page.goto("/policies/shipping");
  await expect(page.getByText(/We cannot deliver to: Afghanistan/)).toBeVisible();
  await page.goto("/shop?price=0-50");
  await expect(page.getByText("Under €50").first()).toBeVisible();
});

test("a blocked country sent past the form is refused", async ({ page }) => {
  await addToCart(page, product.slug);
  await page.goto("/checkout");
  await page.getByLabel("E-mail").fill(uniqueEmail("blocked"));
  await page.getByLabel("Phone").fill("+44 7700 900123");
  await page.getByLabel("Full name").fill("Guest Blocked");
  await page.getByLabel("Address line 1").fill("1 Street");
  await page.getByLabel(/^City/).fill("City");
  await page.getByLabel("Postcode").fill("12345");
  await page.getByLabel(/I have read and accept/).check();
  await page.getByLabel(/Country/).evaluate((el: HTMLSelectElement) => {
    el.options[0].value = "RU";
    el.selectedIndex = 0;
  });
  await page.getByRole("button", { name: "Pay by Wallet" }).click();
  await expect(page.getByText("Please choose a country from the list.")).toBeVisible();
});
