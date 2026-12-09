import request from 'supertest';
import { app } from '../../src/app.js';
import {
  createTestUser,
  authHeader,
  signToken,
  expectErrorResponse
} from '../helpers/testHelpers.js';
import '../helpers/testSetup.js';

describe('JWT auth middleware', () => {
  let token;

  beforeEach(async () => {
    ({ token } = await createTestUser());
  });

  it('should reject requests without Authorization header', async () => {
    const res = await request(app).get('/api/users/profile').expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Token manquant ou invalide');
  });

  it('should reject a header that is not Bearer', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set({ Authorization: `Token ${token}` })
      .expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Token manquant ou invalide');
  });

  it('should reject a malformed JWT', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set(authHeader('not.a.valid.jwt'))
      .expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Token invalide');
  });

  it('should reject a JWT signed with the wrong secret', async () => {
    const badToken = signToken({ userId: 'whatever' });
    // Remplace la signature pour simuler une mauvaise clé
    const parts = badToken.split('.');
    parts[2] = 'invalidsignature';
    const forged = parts.join('.');

    const res = await request(app)
      .get('/api/users/profile')
      .set(authHeader(forged))
      .expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Token invalide');
  });

  it('should reject a token for a deleted user', async () => {
    const orphanToken = signToken({ userId: 'user-does-not-exist' });

    const res = await request(app)
      .get('/api/users/profile')
      .set(authHeader(orphanToken))
      .expect(401);

    expectErrorResponse(res);
    expect(res.body).toHaveProperty('message', 'Utilisateur non trouvé');
  });
});
