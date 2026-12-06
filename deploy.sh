#!/usr/bin/env bash
# 網站已搬到新 VPS（rwy.tw、璃白yu光.tw），部署一律走這支。舊主機的 /var/www/rwy694 不再對外。
set -euo pipefail
/root/discord/rwy-api/deploy-vps.sh
for p in / /app.js /style.css /admin/; do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "https://rwy.tw$p")" "$p"
done
