import { test, expect } from '@playwright/test';
import { clear } from 'node:console';


test('Verify Location:', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Location' }).click();

    await expect(page.locator('text=Our Location')).toBeVisible();
    await expect(page.locator('text=Find us in the beautiful Newingtonfordburyshire countryside')).toBeVisible();
    await expect(page.locator('text=Contact Information')).toBeVisible();
    await expect(page.locator('text=Address')).toBeVisible();

});

