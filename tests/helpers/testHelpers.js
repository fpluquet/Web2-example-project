import request from 'supertest';
import jwt from 'jsonwebtoken';
import { app } from '../../src/app.js';
import User from '../../src/models/User.js';
import userRepository from '../../src/repositories/UserRepository.js';
import { getJwtSecret } from '../../src/config/jwt.js';

const DEFAULT_USER = {
  username: 'testuser',
  email: 'test@example.com',
  password: 'Password123'
};

/** En-tête Authorization Bearer pour les requêtes authentifiées. */
export const authHeader = (token) => ({ Authorization: `Bearer ${token}` });

/**
 * Crée un utilisateur de test.
 * - rôle `user` (défaut) : via POST /api/auth/register
 * - rôle `admin` : insertion directe (register ne permet pas de choisir le rôle)
 *
 * @param {object} [overrides] username, email, password, role
 * @returns {Promise<{ token: string, userId: string, user: object }>}
 */
export const createTestUser = async (overrides = {}) => {
  const userData = { ...DEFAULT_USER, ...overrides };
  const { role = 'user', username, email, password } = userData;

  if (role === 'admin') {
    const user = new User({ username, email, password, role: 'admin' });
    await user.hashPassword();
    await userRepository.save(user);

    const loginRes = await attemptLogin(email, password);
    return {
      token: loginRes.body.data.token,
      userId: loginRes.body.data.user.id,
      user: loginRes.body.data.user
    };
  }

  const registerRes = await request(app)
    .post('/api/auth/register')
    .send({ username, email, password });

  return {
    token: registerRes.body.data.token,
    userId: registerRes.body.data.user.id,
    user: registerRes.body.data.user
  };
};

/** Raccourci : crée un administrateur de test. */
export const createAdminUser = (overrides = {}) =>
  createTestUser({
    username: 'admin',
    email: 'admin@example.com',
    password: 'Admin1234',
    role: 'admin',
    ...overrides
  });

export const attemptLogin = (email, password) => {
  return request(app)
    .post('/api/auth/login')
    .send({ email, password });
};

export const changePassword = (token, passwordData) => {
  return request(app)
    .put('/api/users/change-password')
    .set(authHeader(token))
    .send(passwordData);
};

/** JWT signé avec un payload arbitraire (pour tester les cas d'erreur). */
export const signToken = (payload, options = {}) =>
  jwt.sign(payload, getJwtSecret(), { expiresIn: '1h', ...options });

export const expectSuccessResponse = (response, message = null) => {
  expect(response.body).toHaveProperty('success', true);
  if (message) {
    expect(response.body).toHaveProperty('message', message);
  }
};

export const expectErrorResponse = (response, hasErrors = false) => {
  expect(response.body).toHaveProperty('success', false);
  if (hasErrors) {
    expect(response.body).toHaveProperty('errors');
  }
};
