import { test, expect } from '@playwright/test';

test('Get branding', async ({ request }) => {
  const res = await request.get('/branding');
  expect(res.status()).toBe(200);
});