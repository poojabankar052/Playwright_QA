import { test, expect, request as playwrightRequest } from '@playwright/test';

test('Delete a booking using generated ID', async () => {
  const apiContext = await playwrightRequest.newContext({
    baseURL: 'https://automationintesting.online',
  });

  const createPayload = {
    roomid: 1,
    firstname: 'Pooja',
    lastname: 'bankar',
    depositpaid: false,
    bookingdates: {
      checkin: '2026-03-18',
      checkout: '2026-03-21'
    },
    email: 'Poojabankar052@gmail.com',
    phone: '12345678901'
  };

  const createRes = await apiContext.post('/api/booking', { data: createPayload });
  expect(createRes.status()).toBe(201);

  const createBody = await createRes.json();
  const roomid = createBody.roomid;
  console.log('Booking created with ID:', roomid);

  const deleteRes = await apiContext.delete(`/api/room/${roomid}`);
  expect(deleteRes.status()).toBe(200);
  const deleteBody = await deleteRes.json();
  expect(deleteBody).toEqual({ success: true });
  console.log('Delete response:', deleteBody);

  await apiContext.dispose();
});