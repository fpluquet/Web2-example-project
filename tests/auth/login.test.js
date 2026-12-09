import request from 'supertest';
import { app } from '../../src/app.js';
import {
  createTestUser,
  attemptLogin,
  expectSuccessResponse,
  expectErrorResponse
} from '../helpers/testHelpers.js';
import '../helpers/testSetup.js';

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await createTestUser();
  });

  it('should log in with valid credentials', async () => {
    const res = await attemptLogin('test@example.com', 'Password123').expect(200);

    expectSuccessResponse(res);
    expect(res.body.data).toHaveProperty('user');
    expect(res.body.data).toHaveProperty('token');
    expect(res.body.data.user.email).toBe('test@example.com');
    expect(res.body.data.user).not.toHaveProperty('password');
  });

  it('should reject a wrong password', async () => {
    const res = await attemptLogin('test@example.com', 'WrongPass1').expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Identifiants invalides');
  });

  it('should reject an unknown email', async () => {
    const res = await attemptLogin('unknown@example.com', 'Password123').expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Identifiants invalides');
  });

  it('should reject an invalid email format', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'not-an-email', password: 'Password123' })
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should reject a missing password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com' })
      .expect(400);

    expectErrorResponse(res, true);
  });
});
