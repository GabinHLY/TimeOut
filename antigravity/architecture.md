# Architecture

## Apps
- apps/api: API HTTP (Fastify), accès DB (Drizzle), jobs (BullMQ)
- apps/web: UI (Nuxt 3)
- apps/analytics: calculs offline/metrics (Python)

## Packages
- packages/shared:
  - types TS partagés
  - schémas Zod partagés si utile (attention: pas de couplage excessif)

## Infra
- docker-compose: postgres, redis, api, web, analytics
- .env.example: variables nécessaires
