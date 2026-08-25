# syntax=docker/dockerfile:1

# =============================================================================
# Evalora - production image
#
# Stages, so the shipped image carries only what is needed to serve the app:
#   base    - Node + the Alpine compatibility shim, shared by the build stages
#   deps    - node_modules installed from the lockfile
#   builder - the Next.js standalone build
#   runner  - what ships: Node, the standalone server, and the static assets
#
# NOTE ON SECRETS
# No secret is baked into this image. NEXT_PUBLIC_* values are inlined into the
# client bundle at build time by design and are therefore public - only the
# Supabase URL and publishable (anon) key belong there. Server-only secrets,
# including the service-role key, are supplied at *run* time through the
# environment and must never appear as a build argument or an ENV line here.
# =============================================================================

ARG NODE_VERSION=22-alpine


# --- base --------------------------------------------------------------------
FROM node:${NODE_VERSION} AS base

# Next.js ships native binaries (SWC, Turbopack) that expect a few glibc
# symbols. This is the shim the official Next.js Alpine image uses.
RUN apk add --no-cache libc6-compat

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1


# --- deps --------------------------------------------------------------------
FROM base AS deps

# Copied on their own so this layer stays cached until the lockfile changes.
COPY package.json package-lock.json ./
RUN npm ci


# --- builder -----------------------------------------------------------------
FROM base AS builder

# The Supabase browser client is configured at build time because Next.js
# inlines NEXT_PUBLIC_* into the client bundle. Pass these with --build-arg.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
ENV NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build


# --- runner ------------------------------------------------------------------
FROM base AS runner

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# `standalone` holds server.js plus only the traced node_modules. `public` and
# `.next/static` are not part of it and must be copied alongside.
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public

# Run unprivileged. The node image already ships a `node` user (uid 1000).
RUN mkdir -p .next/cache && chown -R node:node /app
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# The standalone server, not `next start` - the Next CLI is not in this image.
CMD ["node", "server.js"]
