import { test, expect } from '@playwright/test';

test('Get rooms', async ({ request }) => {
  const res = await request.get('/room');
  expect(res.status()).toBe(200);
});