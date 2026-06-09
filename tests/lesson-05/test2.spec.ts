import { test } from "@playwright/test";
test('Bai 2', async ({ page }) => {
    await test.step("Add product 1", async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.locator('//a[@href="02-xpath-product-page.html"]').click();

        // Add 2 product 1
        const addTocartProduct1 = page.locator("//button[@data-product-id='1']");
        await addTocartProduct1.dblclick();

    });
    // add 3 product 2

    await test.step("Add produt 2", async () => {
        const addToCartProduct2 = page.locator("//button[@data-product-id='2']");
        await addToCartProduct2.click({
            clickCount: 3
        });
    });
    // add 1 product 3
    await test.step("Add product 3", async () => {
        const addToCartproduct3 = page.locator("//button[@data-product-id='3']");
        await addToCartproduct3.click();
    });
});
