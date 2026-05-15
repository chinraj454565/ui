# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22
ARG YARN_VERSION=1.22.22

# ============================================
# Stage 1: Deps - install dependencies against locked manifests
# ============================================
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app

ARG YARN_VERSION
ENV NEXT_TELEMETRY_DISABLED=1

RUN corepack enable \
 && corepack prepare yarn@${YARN_VERSION} --activate

COPY package.json yarn.lock .yarnrc.yml ./

RUN --mount=type=cache,target=/root/.cache/yarn \
    yarn install --frozen-lockfile

# ============================================
# Stage 2: Builder - compile Next.js standalone
# ============================================
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app

ARG YARN_VERSION
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV BUILD_STANDALONE=1

# NEXT_PUBLIC_* values are inlined into the client bundle at build time.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AUTH_URL
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_ASSETS_URL
ARG NEXT_PUBLIC_AI_SKIN_API_URL
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY
ARG NEXT_PUBLIC_WHATSAPP_PHONE
ARG NEXT_PUBLIC_POSTHOG_KEY
ARG NEXT_PUBLIC_POSTHOG_HOST
ARG NEXT_PUBLIC_IP_LOOKUP_URL
ARG NEXT_PUBLIC_HASH_VERSION
ARG NEXT_PUBLIC_LIVE_URL
ARG NEXT_PUBLIC_APP_URL
ARG BLOG_URL

ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_AUTH_URL=${NEXT_PUBLIC_AUTH_URL}
ENV NEXT_PUBLIC_BASE_URL=${NEXT_PUBLIC_BASE_URL}
ENV NEXT_PUBLIC_ASSETS_URL=${NEXT_PUBLIC_ASSETS_URL}
ENV NEXT_PUBLIC_AI_SKIN_API_URL=${NEXT_PUBLIC_AI_SKIN_API_URL}
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=${NEXT_PUBLIC_TURNSTILE_SITE_KEY}
ENV NEXT_PUBLIC_WHATSAPP_PHONE=${NEXT_PUBLIC_WHATSAPP_PHONE}
ENV NEXT_PUBLIC_POSTHOG_KEY=${NEXT_PUBLIC_POSTHOG_KEY}
ENV NEXT_PUBLIC_POSTHOG_HOST=${NEXT_PUBLIC_POSTHOG_HOST}
ENV NEXT_PUBLIC_IP_LOOKUP_URL=${NEXT_PUBLIC_IP_LOOKUP_URL}
ENV NEXT_PUBLIC_HASH_VERSION=${NEXT_PUBLIC_HASH_VERSION}
ENV NEXT_PUBLIC_LIVE_URL=${NEXT_PUBLIC_LIVE_URL}
ENV NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}
ENV BLOG_URL=${BLOG_URL}

RUN corepack enable \
 && corepack prepare yarn@${YARN_VERSION} --activate

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN yarn build

# ============================================
# Stage 3: Runner - minimal Node Alpine, non-root, standalone server
# ============================================
FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3001
ENV HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs \
 && adduser  -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3001

CMD ["node", "server.js"]
