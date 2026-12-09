# Tests

Pyramide utilisée dans ce projet :

1. **API (Jest + Supertest)** — rapide, base SQLite en mémoire
2. **E2E headless (Playwright)** — parcours navigateur automatisés
3. **E2E visible (Cypress open)** — démo cours, navigateur contrôlé à l’écran

## Structure API (`tests/`)

```
tests/
├── helpers/
│   ├── testHelpers.js     # createTestUser, createAdminUser, authHeader, assertions
│   └── testSetup.js       # reset DB afterEach, close server afterAll
├── auth/
│   ├── register.test.js
│   ├── login.test.js
│   └── token.test.js      # JWT manquant / invalide / utilisateur absent
├── users/
│   ├── changePassword.test.js
│   ├── profile.test.js
│   └── adminListUsers.test.js
├── todos/
│   └── todos.test.js
└── routes/
    └── home.test.js       # GET / sert l’index HTML statique
```

### Helpers utiles

- `createTestUser(overrides?)` — inscription (rôle `user`) ou insertion admin si `role: 'admin'`
- `createAdminUser()` — raccourci admin
- `authHeader(token)` — `{ Authorization: 'Bearer …' }`
- `attemptLogin` / `changePassword` / `signToken`
- `expectSuccessResponse` / `expectErrorResponse`

### Lancer les tests API

```bash
npm test
npm test -- auth/login.test.js
npm test -- users/
```

Base en mémoire (`ENVIRONMENT=test`) : `src/data/app.prod.sqlite` n’est jamais touchée.

## E2E Playwright (headless)

```bash
npm run test:e2e          # lance le serveur e2e + les specs
npm run test:e2e:report   # rapport HTML Playwright
```

- Specs : `e2e/playwright/*.spec.js`
- Serveur : port **3100**, base `src/data/app.e2e.sqlite`, seed léger (`admin` + `alice`)
- Comptes : voir `e2e/credentials.js`

## E2E Cypress (navigateur visible)

Dans un terminal :

```bash
npm run start:e2e
```

Dans un autre :

```bash
npm run test:cypress:open
```

Choisir un spec dans `e2e/cypress/e2e/` (commentés en français pour le cours).

Mode headless optionnel : `npm run test:cypress` (serveur e2e déjà démarré).
