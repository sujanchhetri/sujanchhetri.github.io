#!/usr/bin/env bash
# delta-backup.sh: nightly backup for the "delta" home server.
#  - checks every Docker container is running (restarts any that stopped)
#  - copies app data to the external SSD with rsync, using dated hard-linked snapshots
#  - keeps the last 14 snapshots and logs disk usage
# Run from cron:  15 2 * * *  /opt/scripts/delta-backup.sh
set -euo pipefail

SRC_DIRS=("/DATA/AppData" "/DATA/Media/Photos")   # CasaOS app data and Immich library
DEST="/mnt/ssd/backups"
KEEP=14
LOG="/var/log/delta-backup.log"
STAMP="$(date +%F_%H%M)"

log() { echo "$(date '+%F %T') $*" | tee -a "$LOG"; }

# 1. Container health
for c in $(docker ps -a --format '{{.Names}}'); do
  state="$(docker inspect -f '{{.State.Status}}' "$c")"
  if [[ "$state" != "running" ]]; then
    log "WARN $c is $state, restarting"
    docker start "$c" >/dev/null && log "OK   $c restarted"
  fi
done

# 2. Is the SSD mounted?
if ! mountpoint -q /mnt/ssd; then
  log "ERROR /mnt/ssd is not mounted, backup skipped"
  exit 1
fi

# 3. Snapshot with rsync (unchanged files are hard links, so each snapshot is cheap)
mkdir -p "$DEST"
LATEST="$DEST/latest"
TARGET="$DEST/$STAMP"
LINK=(); [[ -d "$LATEST" ]] && LINK=(--link-dest="$LATEST")
rsync -a --delete "${LINK[@]}" "${SRC_DIRS[@]}" "$TARGET/"
ln -sfn "$TARGET" "$LATEST"
log "OK   snapshot $STAMP ($(du -sh "$TARGET" | cut -f1))"

# 4. Retention
ls -1d "$DEST"/20* | sort | head -n -"$KEEP" | while read -r old; do
  rm -rf "$old" && log "OK   pruned $(basename "$old")"
done

log "INFO SSD usage: $(df -h /mnt/ssd | awk 'NR==2{print $3" of "$2" ("$5")"}')"
