#!/usr/bin/env bash
# a compressed dump of the database, written outside the container
set -euo pipefail
mkdir -p backups
FILE="backups/products-$(date +%Y%m%d-%H%M%S).gz"

docker compose -f compose.prod.yml exec -T mongo sh -c \
  'mongodump -u "$MONGO_INITDB_ROOT_USERNAME" -p "$MONGO_INITDB_ROOT_PASSWORD" \
   --authenticationDatabase admin --db product_management --archive --gzip' > "$FILE"

ls -l "$FILE"
