# TimeOut Monorepo

Outil d'entraîneur football basé sur data réelle.

## Architecture

- **Apps**
  - `apps/api`: Node.js, Fastify, Zod, Drizzle ORM, PostgreSQL. Endpoint: `http://localhost:3001`
  - `apps/web`: Nuxt 3, TailwindCSS. Endpoint: `http://localhost:3000`
  - `apps/analytics`: Python, Pandas, SQLAlchemy. Ingestion et calculs.
- **Packages**
  - `packages/shared`: Types TypeScript partagés.
- **Infrastructure**
  - Docker Compose (Postgres, Redis, Apps).

## Prérequis

- Node.js v20+
- pnpm (`corepack enable` ou `npm i -g pnpm`)
- Docker & Docker Compose

## Démarrage Rapide

1. **Installation des dépendances**
   ```bash
   pnpm install
   ```

2. **Configuration**
   Copiez `.env.example` vers `.env` (optionnel si les défauts de docker-compose vous vont, mais pour API local c'est utile)
   ```bash
   cp apps/api/.env.example apps/api/.env
   ```

3. **Lancement Infrastructure (Docker)**
   ```bash
   docker-compose up --build
   ```
   L'API sera accessible sur [http://localhost:3001/health](http://localhost:3001/health).
   Le Dashboard Web sur [http://localhost:3000](http://localhost:3000).

## Commandes Utiles

- `pnpm dev`: Lancer API et Web en mode dev local (nécessite une DB locale ou docker running).
- `pnpm lint`: Vérifier le style du code.
- `pnpm typecheck`: Vérifier les types TypeScript.
- `pnpm build`: Builder tous les paquets.

## Développement

Chaque app a ses scripts dans `package.json`.
Le monorepo utilise PNPM workspaces.

## Structure

```
.
├── apps/
│   ├── api/        # Backend
│   ├── web/        # Frontend
│   └── analytics/  # Python scripts
├── packages/
│   └── shared/     # Shared code
├── docker-compose.yml
└── package.json
```
