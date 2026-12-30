# Runbook

## Deploy
1. Merge a pull request whose checks are green.
2. `TAG=<commit> docker compose -f compose.prod.yml build`
3. `./scripts/deploy.sh <commit>`

## Roll back
`./scripts/deploy.sh <previous tag>` (automatic when the new release is unhealthy).
A rollback restores code, not data. Keep database changes backward compatible.

## Back up and restore
- `./scripts/backup.sh`, then `./scripts/restore-test.sh backups/<file>.gz`
- Copy backups off the server.

## When the alert fires
1. `./scripts/uptime-check.sh`
2. `docker compose -f compose.prod.yml ps`
3. `docker compose -f compose.prod.yml logs --tail 50 api`
4. Check error tracking for the release tag. Roll back first, investigate second.

## Redis and the job worker
- Redis down: the site keeps working, lists come from MongoDB, new jobs are lost and logged as "Job not queued".
- Failed jobs stay in the queue (last 500). Check `docker compose -f compose.prod.yml logs worker`.
