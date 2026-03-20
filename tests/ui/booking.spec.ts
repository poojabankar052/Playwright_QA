import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';


test('Verify when user on book now, available room should be displayed:', async ({ page }) => {
    //const home = new HomePage(page);
    await page.goto('https://automationintesting.online');
    await expect(page.locator('text=Welcome to Shady Meadows B&B')).toBeVisible();


    const bookingLink = page.locator('a[href="#booking"]'); // Corrected the selector
    await bookingLink.click();

    await expect(page.locator('text=Check Availability & Book Your Stay')).toBeVisible();

 });


 