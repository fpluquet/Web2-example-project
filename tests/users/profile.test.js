import request from 'supertest';
import { app } from '../../src/app.js';
import {
  createTestUser,
  authHeader,
  expectSuccessResponse,
  expectErrorResponse
} from '../helpers/testHelpers.js';
import '../helpers/testSetup.js';

describe('GET /api/users/profile', () => {
  let token;
  let user;

  beforeEach(async () => {
    ({ token, user } = await createTestUser());
  });

  it('should return the current user profile', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set(authHeader(token))
      .expect(200);

    expectSuccessResponse(res);
    expect(res.body.data.email).toBe(user.email);
    expect(res.body.data.username).toBe(user.username);
    expect(res.body.data).not.toHaveProperty('password');
  });

  it('should reject unauthenticated access', async () => {
    const res = await request(app).get('/api/users/profile').expect(401);
    expectErrorResponse(res);
  });
});

describe('PUT /api/users/profile', () => {
  let token;

  beforeEach(async () => {
    ({ token } = await createTestUser());
  });

  it('should update username', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .set(authHeader(token))
      .send({ username: 'newname' })
      .expect(200);

    expectSuccessResponse(res);
    expect(res.body.data.username).toBe('newname');
  });

  it('should update email', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .set(authHeader(token))
      .send({ email: 'new@example.com' })
      .expect(200);

    expectSuccessResponse(res);
    expect(res.body.data.email).toBe('new@example.com');
  });

  it('should reject empty body', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .set(authHeader(token))
      .send({})
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should reject duplicate email', async () => {
    await createTestUser({
      username: 'otheruser',
      email: 'other@example.com',
      password: 'Password123'
    });

    const res = await request(app)
      .put('/api/users/profile')
      .set(authHeader(token))
      .send({ email: 'other@example.com' })
      .expect(400);

    expectErrorResponse(res);
    expect(res.body.message).toMatch(/existe déjà/);
  });

  it('should reject unauthenticated access', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .send({ username: 'nobody' })
      .expect(401);

    expectErrorResponse(res);
  });
});
