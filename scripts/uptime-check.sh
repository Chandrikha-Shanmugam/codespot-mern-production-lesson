#!/usr/bin/env bash
# three failures in a row raise the alert, one slow moment does not
URL="${1:-https://localhost/api/health}"
FAILS=0
for attempt in 1 2 3; do
  CODE="$(curl -ks -o /dev/null -m 5 -w '%{http_code}' "$URL")"
  echo "$(date -u +%H:%M:%S) GET $URL -> $CODE"
  [ "$CODE" = "200" ] || FAILS=$((FAILS + 1))
  sleep 2
done
if [ "$FAILS" -ge 3 ]; then echo "ALERT: $URL is down"; exit 1; fi
echo "OK"
