# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

COPY . .
RUN npx ng build --configuration docker

# Stage 2: Runtime
FROM node:20-alpine

RUN apk add --no-cache ca-certificates tzdata

RUN addgroup -g 1001 -S nodejs && adduser -S node -u 1001

WORKDIR /app

COPY --from=build --chown=node:nodejs /app/dist/browser ./dist/browser
COPY --from=build --chown=node:nodejs /app/dist/server ./dist/server

USER node

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:4000/ || exit 1

CMD ["node", "dist/server/server.mjs"]
