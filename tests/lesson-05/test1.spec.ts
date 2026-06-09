import { expect, test } from '@playwright/test';
test('Bai 1', async ({ page }) => {
    await test.step("Step 1: Nhap thong tin", async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.locator('//a[@href="01-xpath-register-page.html"]').click();

        //Fill username, email
        await page.locator('//input[@id="username"]').fill("luyennt");
        await page.locator('//input[@id="email"]').fill("luyennt@gmail.com");

        //Gender
        const maleRadio = page.locator("input[name='gender'][value='male']");
        const femaleRadio = page.locator("input[name='gender'][value='female']");

        await femaleRadio.check();
        await expect(femaleRadio).toBeChecked();
        await expect(maleRadio).not.toBeChecked();

        //Hobbies
        const hobbies1 = page.locator("input[name='hobbies'][value='reading']");
        const hobbies2 = page.locator("input[name='hobbies'][value='traveling']");
        const hobbies3 = page.locator("input[name='hobbies'][value='cooking']");

        await hobbies2.check();
        await hobbies3.check();

        await expect(hobbies1).not.toBeChecked();
        await expect(hobbies2).toBeChecked();
        await expect(hobbies3).toBeChecked();

        //Interests
        const interestsSelect = page.locator("#interests");

        await interestsSelect.selectOption(["technology", "music", "sports"]);
        //Country
        const countrySelect = page.locator("#country");

        await countrySelect.selectOption('canada');
        await expect(countrySelect).toHaveValue('canada');

        //Date of birth
        const birthdayInput = page.locator("#dob");

        await birthdayInput.fill("2001-05-20");

        //Profile Picture
        const fileInput = page.locator("#profile");

        await fileInput.setInputFiles("tests/lesson-05/data/pic.jpg");

        //Biography
        const bioInput = page.locator("#bio");
        await bioInput.fill("test");


    });
    await test.step("Step 2: Click button Register", async () => {
        await page.locator("//button[@type='submit']").click();

    });
});
