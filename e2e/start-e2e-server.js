/**
 * Démarre l'API + front pour les tests e2e :
 * 1. force une base SQLite dédiée (app.e2e.sqlite)
 * 2. seed léger (admin + alice)
 * 3. lance le serveur Express
 *
 * Port par défaut : 3100 (évite le conflit avec `npm start` sur 3000).
 */
import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

process.env.DB_PATH =
  process.env.DB_PATH || path.join(root, 'src', 'data', 'app.e2e.sqlite');
// Forcer 3100 (ignore PORT du .env) pour ne pas heurter `npm start` / Jest
process.env.PORT = process.env.E2E_PORT || '3100';
// Évite le 429 express-rate-limit pendant les suites navigateur
process.env.DISABLE_RATE_LIMIT = '1';

// Important : importer le seed APRÈS avoir fixé DB_PATH
const { seedE2eDatabase, E2E_USERS } = await import('./seed-e2e.js');
await seedE2eDatabase();
console.log(
  `E2E prêt — ${process.env.DB_PATH} — comptes : ${E2E_USERS.admin.email} / ${E2E_USERS.user.email}`
);

await import('../src/app.js');
