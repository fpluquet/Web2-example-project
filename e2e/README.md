# Tests end-to-end

Deux outils pour montrer la même idée (parcours navigateur) avec des usages différents.

| Outil | Mode | Usage cours |
|-------|------|-------------|
| **Playwright** | headless | CI / `npm run test:e2e` — rapide, sans fenêtre |
| **Cypress** | navigateur visible | Démo — `npm run test:cypress:open` |

## Prérequis

- `.env` avec `JWT_SECRET` (comme pour l’API)
- Comptes seedés automatiquement : voir [`credentials.js`](credentials.js)

## Playwright

```bash
npm run test:e2e
npm run test:e2e:report
```

Le `webServer` Playwright lance [`start-e2e-server.js`](start-e2e-server.js) (port **3100**, base `app.e2e.sqlite`, rate-limit désactivé).

## Cypress (démo)

```bash
# Terminal 1
npm run start:e2e

# Terminal 2
npm run test:cypress:open
```

Ouvrir un spec dans `cypress/e2e/` : les commentaires expliquent `cy.visit`, `cy.get`, `cy.intercept`, etc.

Mode headless (optionnel) : serveur e2e démarré, puis `npm run test:cypress`.
