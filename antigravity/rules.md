# Règles de dev (OBLIGATOIRE)

## 1) Priorités absolues
1. Correctness > simplicité > performance > features.
2. Aucun code mort. Aucun fichier inutile.
3. Tout changement doit rester cohérent avec l’existant (mêmes patterns).
4. Aucune logique métier dans les routes: utiliser services/use-cases.

## 2) Workflow obligatoire
- Toujours proposer un mini-plan (3–7 étapes) avant gros changement.
- Petits commits logiques (ou changements groupés par étape).
- Après modifications:
  - lint OK
  - typecheck OK
  - tests OK
- Si tu casses quelque chose: tu répares immédiatement.

## 3) TypeScript / qualité
- `strict: true`, pas de `any`.
- Validation systématique des inputs (Zod côté API).
- Erreurs: messages clairs + codes HTTP corrects.
- Logs structurés (pino), pas de console.log en prod.

## 4) Performance & sécurité (minimum)
- Éviter N+1 DB, sélectionner uniquement les champs nécessaires.
- Pagination sur listes dès que pertinent.
- Rate limiting basique.
- Ne jamais exposer de secrets, ne jamais afficher .env.

## 5) Conventions d’architecture
- Monorepo:
  - apps/web (Nuxt)
  - apps/api (Fastify)
  - apps/analytics (Python)
  - packages/shared (types/validators partagés)
- Feature-first quand c’est possible:
  - apps/api/src/modules/<feature>/{routes,service,repo,schemas}.ts
- Toujours ajouter README au niveau root + éventuellement par app.

## 6) Interdits
- Ajouter une dépendance sans justification.
- Refactor massif non demandé.
- Commandes destructrices sans confirmation explicite.
