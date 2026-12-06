#!/usr/bin/env bash
set -euo pipefail

EDDA_SERVER="${EDDA_SERVER:-root@192.168.88.98}"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "${1:-}" = "--template" ]; then
  scp -q "$here/unraid/my-Edda.xml" \
    "$EDDA_SERVER:/boot/config/plugins/dockerMan/templates-user/my-Edda.xml"
  scp -q "$here/deploy/edda.blinkneuron.eu.conf" \
    "$EDDA_SERVER:/mnt/user/appdata/swag/nginx/site-confs/edda.blinkneuron.eu.conf"
fi

if [ "${1:-}" = "--sync-archive" ] || [ "${2:-}" = "--sync-archive" ]; then
  if [ -d "$here/archive" ]; then
    ssh "$EDDA_SERVER" "mkdir -p /mnt/user/appdata/edda/archive"
    rsync -az "$here/archive/" "$EDDA_SERVER:/mnt/user/appdata/edda/archive/"
    echo "Synced local source archive to Node304 /mnt/user/appdata/edda/archive/."
  fi
fi

ssh "$EDDA_SERVER" bash -s <<'REMOTE'
set -euo pipefail

if [ ! -f /boot/config/plugins/dockerMan/templates-user/my-Edda.xml ]; then
  echo "Run the install script with --template first." >&2
  exit 1
fi

if [ "$(docker container inspect --format '{{.State.Running}}' edda 2>/dev/null || true)" != true ]; then
  echo "Add or start edda in the Unraid Docker tab, then rerun this script." >&2
  exit 1
fi

/usr/local/emhttp/plugins/dynamix.docker.manager/scripts/update_container edda >/dev/null
if ! curl --fail --silent --show-error --retry 10 --retry-connrefused --max-time 3 \
    http://127.0.0.1:8694/health | grep -x ok; then
  docker logs --tail 40 edda
  exit 1
fi
curl --fail --silent --show-error --output /dev/null http://127.0.0.1:8694/
REMOTE
