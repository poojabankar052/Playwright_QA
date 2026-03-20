import { test,expect } from '@playwright/test';
import { AdminPage } from '../../pages/AdminPage';

test('Admin login success', async ({ page }) => {
  const admin = new AdminPage(page);

  await admin.goto();
  await admin.login('admin', 'password');
  await admin.verifyLoginSuccess();
});

test('Admin login failure', async ({ page }) => {
  const admin = new AdminPage(page);

  await admin.goto();
  await admin.login('wrong', 'wrong');
  //await admin.verifyLoginFailure();
  await expect(page.locator('text=Invalid credentials')).toBeVisible();
});

test('Front Page', async ({ page }) => {
  const admin = new AdminPage(page);

  await admin.goto();
  await admin.login('wrong', 'wrong');
  //await admin.verifyLoginFailure();
  await expect(page.locator('text=Invalid credentials')).toBeVisible();
  await page.click('#frontPageLink')
  await expect(page.locator('text=Welcome to Shady Meadows B&B')).toBeVisible();
});