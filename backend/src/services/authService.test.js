const { registerUser, loginUser } = require('./authService');

describe('authService', () => {
  it('registers and logs in user', async () => {
    const email = `test-${Date.now()}@example.com`;
    await registerUser({ email, password: 'strongPassword123' });

    const response = await loginUser({ email, password: 'strongPassword123' });
    expect(response.accessToken).toBeTruthy();
    expect(response.refreshToken).toBeTruthy();
    expect(response.user.email).toBe(email);
  });
});
