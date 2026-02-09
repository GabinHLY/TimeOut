FROM node:20-alpine AS base

# Setup pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV CI=true
RUN corepack enable && apk add --no-cache git

WORKDIR /app

# Copy root workspace config
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml tsconfig.base.json tsconfig.json ./

# Disable prepare script to prevent lefthook from failing (no .git in docker)
RUN npm pkg delete scripts.prepare

# Copy api package config
COPY apps/api/package.json ./apps/api/package.json
COPY packages/shared/package.json ./packages/shared/package.json

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source
COPY apps/api ./apps/api
COPY packages/shared ./packages/shared

# Build
ENV NODE_ENV=production
RUN pnpm --filter api run build
# RUN pnpm prune --prod (Disabled to debug missing modules)


WORKDIR /app/apps/api
EXPOSE 3001
CMD ["node", "dist/server.js"]
