# syntax=docker/dockerfile:1.7

# ── Stage 1: build the Angular SSR app ─────────────────────────────────────
FROM node:22-alpine AS build
WORKDIR /app

# Install deps from manifest only (better layer cache)
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

# Copy the rest and build
COPY . .
RUN npm run build

# ── Stage 2: minimal Node runtime that serves the SSR bundle ───────────────
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    PORT=4000 \
    HOST=0.0.0.0

# Copy production node_modules + the SSR build artifacts
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

# Run as non-root user (node user already exists in the image)
USER node

EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:${PORT}/ || exit 1

CMD ["node", "dist/web-portfolio/server/server.mjs"]
