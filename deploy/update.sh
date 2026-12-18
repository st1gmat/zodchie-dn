#!/bin/bash
set -euo pipefail
cd /opt/zodchie
exec 9>/run/lock/zodchie-deploy.lock
flock -w 900 9
revision=${SSH_ORIGINAL_COMMAND:-}
[[ "$revision" =~ ^[0-9a-f]{40}$ ]] || exit 2
[[ $(git branch --show-current) == main ]]
git diff --quiet HEAD --
git fetch origin main
if [[ $(git rev-parse FETCH_HEAD) != "$revision" ]]; then
  echo "Skipped superseded revision"
  exit 0
fi
git merge --ff-only "$revision"
[[ $(git rev-parse HEAD) == "$revision" ]]
compose=(docker compose -f docker-compose.prod.yml)
"${compose[@]}" up -d --build
curl -fsS --retry 25 --retry-all-errors --retry-delay 3 --max-time 10 http://127.0.0.1:3000/ -o /dev/null
echo "Deployed $revision"
