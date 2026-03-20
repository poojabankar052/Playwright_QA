import { test, expect } from '@playwright/test';
import { clear } from 'node:console';

test('Verify the user content form when user entered partial data:', async ({ page }) => {
  await page.goto('/');

  await page.fill('#name', 'Pooja');
  await page.fill('#email', 'poojabankar052@gmail.com');
  await page.fill('#phone', '1234567890');
  await page.fill('#subject', 'Test');
  await page.fill('#description', 'Hello');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Phone must be between 11 and 21 characters.')).toBeVisible();
  await expect(page.locator('text=Message must be between 20 and 2000 characters.')).toBeVisible();
  await expect(page.locator('text=Subject must be between 5 and 100 characters.')).toBeVisible();

});

test('Verify the user content form when user entered incorrect phone:', async ({ page }) => {
  await page.goto('/');

  await page.fill('#name', 'Pooja');
  await page.fill('#email', 'poojabankar052@gmail.com');
  await page.fill('#phone', '1234567890');
  await page.fill('#subject', 'Test_Automation');
  await page.fill('#description', 'Hello, this is to verify the description Box formating');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Phone must be between 11 and 21 characters.')).toBeVisible();


});


test('Verify the user content form when user entered incorrect subject:', async ({ page }) => {
  await page.goto('/');

  await page.fill('#name', 'Pooja');
  await page.fill('#email', 'poojabankar052@gmail.com');
  await page.fill('#phone', '12345678901');
  await page.fill('#subject', 'Test');
  await page.fill('#description', 'Hello, this is to verify the description Box formating');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Subject must be between 5 and 100 characters.')).toBeVisible();

});


test('Verify the user content form when user entered incorrect Description:', async ({ page }) => {
  await page.goto('/');

  await page.fill('#name', 'Pooja');
  await page.fill('#email', 'poojabankar052@gmail.com');
  await page.fill('#phone', '12345678901');
  await page.fill('#subject', 'Test_Automation');
  await page.fill('#description', 'Hello');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Message must be between 20 and 2000 characters.')).toBeVisible();
  
});

test('Verify the user content form when user submit with blank:', async ({ page }) => {
  await page.goto('/');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Phone may not be blank')).toBeVisible();
  await expect(page.locator('text=Name may not be blank')).toBeVisible();
  await expect(page.locator('text=Subject may not be blank')).toBeVisible();
  await expect(page.locator('text=Subject must be between 5 and 100 characters.')).toBeVisible();
  await expect(page.locator('text=Phone must be between 11 and 21 characters.')).toBeVisible();
  await expect(page.locator('text=Email may not be blank')).toBeVisible();
  await expect(page.locator('text=Message may not be blank')).toBeVisible();
  await expect(page.locator('text=Message must be between 20 and 2000 characters.')).toBeVisible();
});


test('Verify the user content form with valid inputs:', async ({ page }) => {
  await page.goto('/');

  await page.fill('#name', 'Pooja');
  await page.fill('#email', 'poojabankar052@gmail.com');
  await page.fill('#phone', '12345678901');
  await page.fill('#subject', 'Test_Subject');
  await page.fill('#description', 'Hello, this is to verify the description Box formating');

  await page.click('button:has-text("Submit")');

  await expect(page.locator('text=Thanks for getting in touch')).toBeVisible();

});