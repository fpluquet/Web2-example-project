import request from 'supertest';
import { app } from '../../src/app.js';
import { createTestUser, expectSuccessResponse, expectErrorResponse } from '../helpers/testHelpers.js';
import '../helpers/testSetup.js';

describe('POST /api/auth/register', () => {
  it('should register a new user', async () => {
    const userData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'Password123'
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(userData)
      .expect(201);

    expectSuccessResponse(res);
    expect(res.body.data).toHaveProperty('user');
    expect(res.body.data).toHaveProperty('token');
    expect(res.body.data.user.email).toBe(userData.email);
    expect(res.body.data.user.role).toBe('user');
    expect(res.body.data.user).not.toHaveProperty('password');
  });

  it('should not register user with invalid email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'invalid-email',
        password: 'Password123'
      })
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should not register with a duplicate email', async () => {
    await createTestUser();

    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'otheruser',
        email: 'test@example.com',
        password: 'Password123'
      })
      .expect(400);

    expectErrorResponse(res);
    expect(res.body.message).toMatch(/existe déjà/);
  });

  it('should not register with a duplicate username', async () => {
    await createTestUser();

    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'other@example.com',
        password: 'Password123'
      })
      .expect(400);

    expectErrorResponse(res);
    expect(res.body.message).toMatch(/existe déjà/);
  });

  it('should not register with a short username', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'ab',
        email: 'short@example.com',
        password: 'Password123'
      })
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should not register with a weak password', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'weakuser',
        email: 'weak@example.com',
        password: 'password'
      })
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should not register with missing fields', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'missing@example.com' })
      .expect(400);

    expectErrorResponse(res, true);
  });
});
