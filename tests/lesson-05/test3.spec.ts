import { test } from '@playwright/test';
test('Bai 3', async ({ page }) => {
    await test.step('Add 100 to do items', async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.locator('//a[@href="03-xpath-todo-list.html"]').click();
        for (let i = 1; i <= 100; i++) {
            //fill o input
            await page.locator("#new-task").fill(`Todo ${i}`);
            //Click button add todo
            await page.locator('//button[@id="add-task"]').click();
        }

    });

    await test.step('Xoa todo le', async () => {
        page.on('dialog', async dialog => dialog.accept());
        for (let i = 1; i <= 99; i += 2) {
            await page.locator(`//button[@id="todo-${i}-delete"]`).click();
        }
    });
})