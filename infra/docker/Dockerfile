# ---- deps ----
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# ---- build ----
FROM node:20-alpine AS build
WORKDIR /app

# Inyectar variables en tiempo de build
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_API_BASE_URL_MODEL
ARG NEXT_PUBLIC_APP_CLIENT_NAME
ARG NEXT_PUBLIC_ADMIN_USER
ARG NEXT_PUBLIC_ADMIN_PASS

# Exportarlas para que Next.js las vea en npm run build
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_BASE_URL_MODEL=$NEXT_PUBLIC_API_BASE_URL_MODEL
ENV NEXT_PUBLIC_APP_CLIENT_NAME=$NEXT_PUBLIC_APP_CLIENT_NAME
ENV NEXT_PUBLIC_ADMIN_USER=$NEXT_PUBLIC_ADMIN_USER
ENV NEXT_PUBLIC_ADMIN_PASS=$NEXT_PUBLIC_ADMIN_PASS

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build


# ---- runtime ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# runtime con prod deps
COPY package*.json ./
RUN npm ci --omit=dev

# artefactos de build
COPY --from=build /app/.next ./.next
COPY public ./public

EXPOSE 3000
CMD ["npm","run","start"]
