// @ts-check
import { test, expect } from "@playwright/test";

test("Landing to Register page", async ({ page }) => {
  const FirstName = "Abilash";
  const LastName = "Konganar";
  const Email = "abilash.23@gmail.com";
  const PhoneNumer = "1234567890";
  const Password = "Aishu.abi@3122";
  const RegUrl = "https://rahulshettyacademy.com/client/#/auth/login";
  const Occupation_DropDown = page.locator("select.custom-select");
  await page.goto(RegUrl);
  await expect(page).toHaveTitle("Let's Shop");
  // await expect(page.locator('a[href*="/register"]')).toBeVisible();
  // await page.locator('a[href*="/register"]').click();
  // await expect(page.locator(".login-title")).toHaveText("Register");
  // await page.locator("#firstName").fill(FirstName);
  // await page.locator("#lastName").fill(LastName);
  // await page.locator("#userEmail").fill(Email);
  // await page.locator("#userMobile").fill(PhoneNumer);
  // await page.locator("#userPassword").fill(Password);
  // await page.locator("#confirmPassword").fill(Password);
  // await Occupation_DropDown.selectOption("Engineer");
  // await page.locator("[value = 'Male']").first().click();
  // await expect(page.locator("[value = 'Male']")).toBeChecked();
  // await page.locator("[type = 'checkbox']").click();
  // await expect(page.locator("[type = 'checkbox']")).toBeChecked();
  // await page.locator("#login").click();
  // const login = page.locator(".headcolor");
  // await expect(login).toHaveText("Account Created Successfully");
  // LOgin page
  await page.goto(RegUrl);
  await page.locator("#userEmail").fill(Email);
  await page.locator("#userPassword").fill(Password);
  await page.locator("#login").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  const Products = page.locator(".card-body");
  const ProductName = "ADIDAS ORIGINAL";
  console.log(titles);
  const count = await Products.count();
  console.log(count);
  for (let i = 0; i < count; i++) {
    if ((await Products.nth(i).locator("b").textContent()) == ProductName) {
      console.log(Products.nth(i));
      // Add to cart
      await Products.nth(i).locator("text =  Add To Cart").click();
      break;
    }
  }
  expect(await page.locator())
});
