#!/usr/bin/env bash
set -euo pipefail

# CINE FRAME MEDIA — Zero-Cost D1 + R2 Backup & Restore Helper
# Usage:
#   ./scripts/backup.sh export   # Exports remote D1 database to backups/d1-YYYYMMDD-HHMMSS.sql
#   ./scripts/backup.sh restore <sql-file>

ACTION="${1:-export}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
mkdir -p "$BACKUP_DIR"

if [ "$ACTION" = "export" ]; then
  TS="$(date -u +%Y%m%d-%H%M%S)"
  OUT="$BACKUP_DIR/d1-$TS.sql"
  echo "Exporting remote D1 database 'cineframe-db' to $OUT..."
  npx wrangler d1 export cineframe-db --remote --output="$OUT"
  echo "Backup complete: $OUT"
elif [ "$ACTION" = "restore" ]; then
  SQL_FILE="${2:-}"
  if [ -z "$SQL_FILE" ] || [ ! -f "$SQL_FILE" ]; then
    echo "Usage: $0 restore <path-to-sql-file>"
    exit 1
  fi
  echo "Restoring $SQL_FILE to remote D1 database 'cineframe-db'..."
  npx wrangler d1 execute cineframe-db --remote --file="$SQL_FILE"
  echo "Restore complete."
else
  echo "Unknown action: $ACTION"
  exit 1
fi
