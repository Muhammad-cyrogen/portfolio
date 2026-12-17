#!/usr/bin/env bash
set -euo pipefail

# Daily PostgreSQL + Uploads backup with 7-day rotation
# Add to VPS crontab: 0 3 * * * /opt/portfolio/scripts/backup.sh

BACKUP_DIR="${BACKUP_DIR:-./backups}"
DATE="$(date +%Y-%m-%d_%H-%M-%S)"
KEEP_DAYS=7

mkdir -p "$BACKUP_DIR"

echo "[$DATE] Starting PostgreSQL backup..."
docker compose exec -T postgres pg_dump -U "${POSTGRES_USER:-portfolio}" "${POSTGRES_DB:-portfolio_db}" \
  | gzip > "$BACKUP_DIR/db_${DATE}.sql.gz"

echo "[$DATE] Archiving uploads volume..."
docker run --rm \
  -v "$(basename "$(pwd)")_uploads_data:/data:ro" \
  -v "$(pwd)/$BACKUP_DIR:/backup" \
  alpine tar czf "/backup/uploads_${DATE}.tar.gz" -C /data .

echo "[$DATE] Rotating backups older than $KEEP_DAYS days..."
find "$BACKUP_DIR" -type f -mtime +$KEEP_DAYS -delete

echo "[$DATE] Backup completed successfully!"
