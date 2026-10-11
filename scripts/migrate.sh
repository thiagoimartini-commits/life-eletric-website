#!/bin/sh
# Runs Payload migrations over Neon's direct (unpooled) connection.
# On Vercel the env vars are already set; locally they come from .env.local.
set -a
[ -f .env.local ] && . ./.env.local
set +a
DATABASE_URL="${DATABASE_URL_UNPOOLED:-$DATABASE_URL}" exec npx payload migrate
