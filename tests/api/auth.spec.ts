import { test, expect, request as playwrightRequest } from '@playwright/test';

test('Valid login', async () => {
  // Create a standalone API context with baseURL
  const apiContext = await playwrightRequest.newContext({
    baseURL: 'https://automationintesting.online',
  });

  // POST valid credentials
  const res = await apiContext.post('/api/auth/login', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      username: 'admin',
      password: 'password',
    },
  });

  // Debugging logs
  console.log('Valid login response status:', res.status());
  console.log('Valid login response body:', await res.text());

  // Status assertion
  expect(res.status()).toBe(200);

  // Body assertion
  const body = await res.json();
  //expect(body.valid).toBe(true);

  await apiContext.dispose();
});

test('Invalid login', async () => {
  // Create a standalone API context with baseURL
  const apiContext = await playwrightRequest.newContext({
    baseURL: 'https://automationintesting.online',
  });

  // POST invalid credentials
  const res = await apiContext.post('/api/auth/login', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: {
      username: 'wrong',
      password: 'wrong',
    },
  });

  // Debugging logs
  console.log('Invalid login response status:', res.status());
  console.log('Invalid login response body:', await res.text());

  // Status assertion
  expect(res.status()).toBe(401); // Assuming the API returns 401 for invalid credentials

  // Body assertion
  const body = await res.json();
  expect(body.error).toBe('Invalid credentials'); // Check for the specific error message

  await apiContext.dispose();
});