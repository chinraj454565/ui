# Build stage
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package files
COPY package.json yarn.lock ./

# Install dependencies (including dev dependencies for build)
RUN yarn install --frozen-lockfile

# Copy source code
COPY . .

# Build the application
RUN yarn build

# Production stage
FROM node:20-alpine AS production

WORKDIR /usr/src/app

# Create non-root user for security first
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Copy package files
COPY package.json yarn.lock ./

# Install only production dependencies as root, then clean up
RUN yarn install --frozen-lockfile --production && yarn cache clean

# Copy built application from builder stage
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/public ./public

# Copy environment file if needed
COPY .env.local ./

# Change ownership of the application files to nextjs user
RUN chown -R nextjs:nodejs /usr/src/app

# Switch to non-root user
USER nextjs

EXPOSE 3001

CMD ["yarn", "start"]
