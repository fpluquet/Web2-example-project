import request from 'supertest';
import { app } from '../../src/app.js';
import {
  createTestUser,
  createAdminUser,
  authHeader,
  expectSuccessResponse,
  expectErrorResponse
} from '../helpers/testHelpers.js';
import '../helpers/testSetup.js';

describe('GET /api/users (admin)', () => {
  it('should list users for an admin', async () => {
    const { token } = await createAdminUser();
    await createTestUser({
      username: 'alice',
      email: 'alice@example.com',
      password: 'Password123'
    });

    const res = await request(app)
      .get('/api/users')
      .set(authHeader(token))
      .expect(200);

    expectSuccessResponse(res);
    expect(res.body.data).toHaveProperty('users');
    expect(res.body.data).toHaveProperty('pagination');
    expect(res.body.data.users.length).toBeGreaterThanOrEqual(2);
    expect(res.body.data.users.every((u) => !('password' in u))).toBe(true);
    expect(res.body.data.pagination).toMatchObject({
      page: 1,
      total: expect.any(Number),
      pages: expect.any(Number)
    });
  });

  it('should support pagination and sorting', async () => {
    const { token } = await createAdminUser();
    await createTestUser({
      username: 'bob',
      email: 'bob@example.com',
      password: 'Password123'
    });
    await createTestUser({
      username: 'carol',
      email: 'carol@example.com',
      password: 'Password123'
    });

    const res = await request(app)
      .get('/api/users')
      .query({ page: 1, limit: 2, sort: 'username', order: 'asc' })
      .set(authHeader(token))
      .expect(200);

    expectSuccessResponse(res);
    expect(res.body.data.users).toHaveLength(2);
    expect(res.body.data.pagination.page).toBe(1);
    const usernames = res.body.data.users.map((u) => u.username);
    expect(usernames).toEqual([...usernames].sort((a, b) => a.localeCompare(b)));
  });

  it('should reject invalid query params', async () => {
    const { token } = await createAdminUser();

    const res = await request(app)
      .get('/api/users')
      .query({ sort: 'password', order: 'sideways' })
      .set(authHeader(token))
      .expect(400);

    expectErrorResponse(res, true);
  });

  it('should forbid access for a regular user', async () => {
    const { token } = await createTestUser();

    const res = await request(app)
      .get('/api/users')
      .set(authHeader(token))
      .expect(403);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty(
      'message',
      'Accès refusé. Droits administrateur requis.'
    );
  });

  it('should reject unauthenticated access', async () => {
    const res = await request(app).get('/api/users').expect(401);
    expectErrorResponse(res);
  });
});
