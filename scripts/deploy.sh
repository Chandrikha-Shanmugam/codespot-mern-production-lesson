#!/usr/bin/env bash
# usage: ./scripts/deploy.sh <tag>   - rolls back by itself if unhealthy
set -euo pipefail

NEW="$1"
PREV="$(cat .deployed 2>/dev/null || true)"
compose() { docker compose -f compose.prod.yml "$@"; }

if TAG="$NEW" compose up -d --no-build --wait --wait-timeout 60; then
  echo "$NEW" > .deployed
  echo "DEPLOYED $NEW"
else
  echo "UNHEALTHY release $NEW"
  if [ -n "$PREV" ]; then
    echo "ROLLING BACK to $PREV"
    TAG="$PREV" compose up -d --no-build --wait --wait-timeout 60
    echo "RUNNING $PREV"
  fi
  exit 1
fi
