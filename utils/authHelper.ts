let token: string;

export async function getToken(request: any) {
  if (token) return token;

  const res = await request.post('/auth', {
    data: {
      username: process.env.ADMIN_USER,
      password: process.env.ADMIN_PASS
    }
  });

  const body = await res.json();
  token = body.token;
  return token;
}