import { test, expect } from '@playwright/test';
test.beforeEach('Login with account admin', async ({ page }) => {
    await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    await page.locator('//input[@id="user_login"]').fill("betterbytes.academy.admin");
    await page.locator('//input[@id="user_pass"]').fill('StrongPass@BetterBytesAcademy');
    await page.locator('//input[@id="wp-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
test.describe('ACCOUNT - Account', () => {
    test('@ACC_001 - Create account with editor permission', async ({ page }) => {
        // Create new account
        await page.getByRole('link', { name: 'Users', exact: true }).click();
        await expect(page.getByRole('heading', { name: 'Users', exact: true })).toBeVisible();
        await expect(page.locator('.page-title-action', { hasText: 'Add User' })).toBeEnabled();
        await page.locator('.page-title-action', { hasText: 'Add User' }).click();
        await page.locator('//input[@id="user_login"]').fill('K23_Luyen');
        await page.locator('//input[@id="email"]').fill('luyennguyen001@gmail.com');
        await page.locator('//input[@id="first_name"]').fill('K23');
        await page.locator('//input[@id="last_name"]').fill('Luyen');
        await page.locator('//input[@id="pass1"]').fill('Luyenk23test@');
        await page.selectOption('#role', 'editor');
        await page.locator('//input[@id="createusersub"]').click();
        await expect(page.locator('#message', { hasText: 'New user created.' })).toBeVisible();
        //Log out
        await page.getByText(/Howdy,/).hover();
        await page.locator('#wp-admin-bar-logout', { hasText: 'Log Out' }).click();

        //Login with new account
        await page.locator('//input[@id="user_login"]').fill("K23_Luyen");
        await page.locator('//input[@id="user_pass"]').fill('Luyenk23test@');
        await page.locator('//input[@id="wp-submit"]').click();

        //Verify login successfully
        await expect(page.locator('.wp-menu-name', { hasText: 'Dashboard' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Posts' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Media' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Pages' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Comments' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Profile' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Tools' })).toBeVisible();

        await expect(page.locator('.wp-menu-name', { hasText: 'Appearance' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Users' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Plugins' })).toBeHidden();

        //Log out account moi tao
        await page.getByText(/Howdy,/).hover();
        await page.locator('#wp-admin-bar-logout', { hasText: 'Log Out' }).click();

        //Login account admin - toi 'Users' Page
        await page.locator('//input[@id="user_login"]').fill("betterbytes.academy.admin");
        await page.locator('//input[@id="user_pass"]').fill('StrongPass@BetterBytesAcademy');
        await page.locator('//input[@id="wp-submit"]').click();

        await page.getByRole('link', { name: 'Users', exact: true }).click();

        // Search user moi tao
        await page.locator('//input[@id="user-search-input"]').fill('K23_Luyen');
        await page.locator('//input[@id="search-submit"]').click();

        //Xoa usser
        const row = page.getByRole('row', { name: 'K23_Luyen' }).first();
        await row.hover();
        await row.getByRole('link', { name: 'Delete' }).click();
        await page.getByRole('radio', { name: 'Delete all content.' }).check();
        await page.locator('#submit', { hasText: 'Confirm Deletion' }).click();

        //Verify account khong con trong danh sach tai khoan
        await page.locator('//input[@id="user-search-input"]').fill('luyennguyen001@gmail.com');
        await page.locator('//input[@id="search-submit"]').click();
        await expect(page.locator('.colspanchange', { hasText: 'No users found.' })).toBeVisible();
    });
    test('ACC_002 - Create account with subscriber permission', async ({ page }) => {
        // Create new account
        await page.getByRole('link', { name: 'Users', exact: true }).click();
        await expect(page.getByRole('heading', { name: 'Users', exact: true })).toBeVisible();
        await expect(page.locator('.page-title-action', { hasText: 'Add User' })).toBeEnabled();
        await page.locator('.page-title-action', { hasText: 'Add User' }).click();
        await page.locator('//input[@id="user_login"]').fill('K23_Luyen');
        await page.locator('//input[@id="email"]').fill('luyennguyen001@gmail.com', { timeout: 10_000 });
        await page.locator('//input[@id="first_name"]').fill('K23');
        await page.locator('//input[@id="last_name"]').fill('Luyen');
        await page.locator('//input[@id="pass1"]').fill('Luyenk23test@');
        await page.selectOption('#role', 'subscriber');
        await page.locator('//input[@id="createusersub"]').click();
        await expect(page.locator('#message', { hasText: 'New user created.' })).toBeVisible();

        //Log out account admin
        await page.getByText(/Howdy,/).hover();
        await page.locator('#wp-admin-bar-logout', { hasText: 'Log Out' }).click();

        //Log in voi account moi
        await page.locator('//input[@id="user_login"]').fill("K23_Luyen");
        await page.locator('//input[@id="user_pass"]').fill('Luyenk23test@');
        await page.locator('//input[@id="wp-submit"]').click();
        // Verify login thanh cong
        await expect(page.locator('.wp-menu-name', { hasText: 'Dashboard' })).toBeVisible();
        await expect(page.locator('.wp-menu-name', { hasText: 'Profile' })).toBeVisible();

        await expect(page.locator('.wp-menu-name', { hasText: 'Appearance' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Users' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Plugins' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Posts' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Media' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Pages' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Comments' })).toBeHidden();
        await expect(page.locator('.wp-menu-name', { hasText: 'Tools' })).toBeHidden();

        //Log out account moi
        await page.getByText(/Howdy,/).hover();
        await page.locator('#wp-admin-bar-logout', { hasText: 'Log Out' }).click();

        //Login admin - toi 'Users' page
        await page.locator('//input[@id="user_login"]').fill("betterbytes.academy.admin");
        await page.locator('//input[@id="user_pass"]').fill('StrongPass@BetterBytesAcademy');
        await page.locator('//input[@id="wp-submit"]').click();

        await page.getByRole('link', { name: 'Users', exact: true }).click();

        //Search user moi tao
        await page.locator('//input[@id="user-search-input"]').fill('K23_Luyen');
        await page.locator('//input[@id="search-submit"]').click();

        //Xoa user
        const row = page.getByRole('row', { name: 'K23_Luyen' }).first();
        await row.hover();
        await row.getByRole('link', { name: 'Delete' }).click();
        await page.locator('#submit', { hasText: 'Confirm Deletion' }).click();

        //Verify account khong con trong danh sach tai khoan
        await page.locator('//input[@id="user-search-input"]').fill('luyennguyen001@gmail.com');
        await page.locator('//input[@id="search-submit"]').click();
        await expect(page.locator('.colspanchange', { hasText: 'No users found.' })).toBeVisible();

    });
});