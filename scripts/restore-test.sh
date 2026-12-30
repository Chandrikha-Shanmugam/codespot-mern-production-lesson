#!/usr/bin/env bash
# a backup is only proven by restoring it: restore into a SECOND database
set -euo pipefail
FILE="$1"

mongo() {
  docker compose -f compose.prod.yml exec -T mongo sh -c \
    "$1 -u \"\$MONGO_INITDB_ROOT_USERNAME\" -p \"\$MONGO_INITDB_ROOT_PASSWORD\" --authenticationDatabase admin $2"
}
count() { mongo mongosh "--quiet --eval 'db.getSiblingDB(\"$1\").products.countDocuments()'"; }

mongo mongorestore "--archive --gzip --drop --nsFrom='product_management.*' --nsTo='restore_test.*'" < "$FILE"

echo "live: $(count product_management) products, restored: $(count restore_test) products"
[ "$(count product_management)" = "$(count restore_test)" ] && echo "RESTORE TEST PASSED"
