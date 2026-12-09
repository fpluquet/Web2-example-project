/**
 * Seed léger pour les tests e2e (Playwright / Cypress).
 * Crée uniquement : 1 admin + 1 utilisateur régulier.
 *
 * Préférer `node e2e/start-e2e-server.js` (fixe DB_PATH puis seed).
 * Ou en CLI :
 *   set DB_PATH=./src/data/app.e2e.sqlite && node e2e/seed-e2e.js
 */
import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../src/models/User.js';
import userRepository from '../src/repositories/UserRepository.js';
import { resetDatabase, closeDatabase, dbPath } from '../src/db/database.js';
import { E2E_USERS } from './credentials.js';

export { E2E_USERS };

export async function seedE2eDatabase() {
  resetDatabase();

  const created = [];
  for (const data of Object.values(E2E_USERS)) {
    const user = new User({ ...data });
    await user.hashPassword();
    await userRepository.save(user);
    created.push(user.toJSON());
  }

  return created;
}

const thisFile = path.resolve(fileURLToPath(import.meta.url));
const invokedAsMain = process.argv[1] && path.resolve(process.argv[1]) === thisFile;

if (invokedAsMain) {
  const created = await seedE2eDatabase();
  console.log(`Seed e2e OK (${dbPath}) : ${created.map((u) => u.email).join(', ')}`);
  closeDatabase();
}
