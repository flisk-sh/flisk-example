FROM oven/bun:1.2.23 AS builder
WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install --ignore-scripts --frozen-lockfile
COPY package.json service.json tsconfig.json ./
COPY src ./src
RUN bun run build

FROM oven/bun:1.2.23-slim
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./
EXPOSE 4001
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:4001/health || exit 1
USER bun
CMD ["bun", "run", "dist/index.js"]
