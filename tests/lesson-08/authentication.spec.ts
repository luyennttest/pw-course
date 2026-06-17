import { test, expect } from '@playwright/test';
test.describe('AUTH - Authentication', () => {
    test.beforeEach('Go to login page', async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
        await expect(page).toHaveURL(/.*wp-login.php/);
    });
    test('@AUTh_001 - Login fail', async ({ page }) => {
        await page.locator('//input[@id="user_login"]').fill("betterbytes.academy.adminn");
        await page.locator('//input[@id="user_pass"]').fill("StrongPass@BetterBytesAcademyy");
        await page.locator('//input[@id="wp-submit"]').click();
        await expect(page.locator('//div[@id="login_error"]')).toHaveText(/Error: The username .* is not registered on this site. If you are unsure of your username, try your email address instead./);

    });
    test('@@AUTH_002 - Login success', async ({ page }) => {
        await page.locator('//input[@id="user_login"]').fill("betterbytes.academy.admin");
        await page.locator('//input[@id="user_pass"]').fill("StrongPass@BetterBytesAcademy");
        await page.locator('//input[@id="wp-submit"]').click();
        await expect(page).toHaveURL(/.*wp-admin/);
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });
});
