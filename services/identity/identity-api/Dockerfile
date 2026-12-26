# Multi-stage build for identity-api
FROM oven/bun:1.2.23 AS builder

WORKDIR /app

# Copy package files
COPY package.json bun.lockb* ./

# Install dependencies
RUN bun install --ignore-scripts --frozen-lockfile

# Copy source
COPY package.json service.json tsconfig.json ./
COPY src ./src

# Build
RUN bun run build

# Production stage
FROM oven/bun:1.2.23-slim

WORKDIR /app

# Copy built files
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./

# Expose port
EXPOSE 4000

# Health check
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:4000/health || exit 1

# Start
USER bun
CMD ["bun", "run", "dist/index.js"]
