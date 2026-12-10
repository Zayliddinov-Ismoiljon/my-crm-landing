#!/usr/bin/env bash
# Landing uchun Nginx + SSL (bir martalik). Ishga tushirish:
#   sudo bash /var/www/markaz-landing/deploy/setup-nginx.sh
# Mavjud saytlarga (api., app.) tegmaydi. nginx -t xato bersa — o'zgarish bekor qilinadi.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)/nginx-landing.conf"
AVAIL=/etc/nginx/sites-available/markaz-landing
ENABLED=/etc/nginx/sites-enabled/markaz-landing

if [ "$(id -u)" -ne 0 ]; then echo "sudo bilan ishga tushiring"; exit 1; fi

if [ -e "$AVAIL" ]; then
  echo "==> $AVAIL allaqachon bor — qayta yozilmaydi (certbot qo'shgan SSL saqlansin)"
else
  echo "==> Nginx konfiguratsiyasi"
  cp "$SRC" "$AVAIL"
fi
ln -sfn "$AVAIL" "$ENABLED"

if ! nginx -t; then
  echo "!! nginx -t xato — landing konfiguratsiyasi o'chirildi, boshqa saytlar o'zgarmadi"
  rm -f "$ENABLED"
  exit 1
fi
systemctl reload nginx

echo "==> SSL sertifikat (Let's Encrypt)"
certbot --nginx -d edu-markaz.uz -d www.edu-markaz.uz --redirect --non-interactive --keep-until-expiring

nginx -t && systemctl reload nginx
echo "==> Tayyor: https://edu-markaz.uz"
