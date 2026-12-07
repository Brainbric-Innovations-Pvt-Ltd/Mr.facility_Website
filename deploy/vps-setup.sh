#!/usr/bin/env bash
# One-time setup of the MR Facility website on the Ubuntu VPS (run as root, from anywhere):
#   bash vps-setup.sh
# Afterwards every push to main deploys automatically (.github/workflows/deploy.yml).
set -euo pipefail

APP_DIR=/opt/mrfacility-website
REPO=${REPO:-https://github.com/Brainbric-Innovations-Pvt-Ltd/Mr.facility_Website.git}
# Private repo: REPO=git@github-mrfacility:Brainbric-Innovations-Pvt-Ltd/Mr.facility_Website.git bash vps-setup.sh

echo "==> Checking Docker, Compose, Nginx, Git"
command -v docker >/dev/null || { echo "Docker is not installed"; exit 1; }
docker compose version >/dev/null || { echo "Docker Compose v2 plugin is missing"; exit 1; }
command -v nginx >/dev/null || { echo "Nginx is not installed"; exit 1; }
command -v git >/dev/null || apt-get install -y git

if ss -lnt | grep -q '127.0.0.1:3005 '; then
  if ! docker ps --format '{{.Names}}' | grep -qx mrfacility-website; then
    echo "Port 127.0.0.1:3005 is already used by something else — change it in compose.yaml and Nginx"; exit 1
  fi
fi

echo "==> Getting the code into $APP_DIR"
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" fetch --prune origin main
  git -C "$APP_DIR" reset --hard origin/main
else
  mkdir -p "$APP_DIR"
  git clone --branch main "$REPO" "$APP_DIR"
fi
cd "$APP_DIR"

if [ ! -f .env ]; then
  echo "==> Creating $APP_DIR/.env from .env.example (fill in SMTP_* before going live)"
  cp .env.example .env
  # The example points the API at localhost for development; production uses the live API
  sed -i 's|^NEXT_PUBLIC_API_URL=.*|NEXT_PUBLIC_API_URL=https://server.mrfacility.in/api|' .env
  chmod 600 .env
fi

echo "==> Building and starting the container"
docker compose up -d --build

echo "==> Waiting for the site"
curl --fail --silent --show-error --output /dev/null --retry 10 --retry-delay 3 --retry-all-errors \
  -A "Mozilla/5.0 (MrFacility setup check)" http://127.0.0.1:3005/
echo "Website is up on 127.0.0.1:3005"

if [ ! -e /etc/nginx/sites-available/mrfacility-website ]; then
  if nginx -T 2>/dev/null | grep -qE 'server_name[^;]*www\.mrfacility\.in'; then
    echo "!! Nginx already has a server block for www.mrfacility.in — point it at http://127.0.0.1:3005 by hand"
  else
    echo "==> Installing Nginx site"
    cp deploy/nginx/mrfacility-website.conf /etc/nginx/sites-available/mrfacility-website
    ln -sf /etc/nginx/sites-available/mrfacility-website /etc/nginx/sites-enabled/mrfacility-website
    nginx -t && systemctl reload nginx
  fi
fi

cat <<'EOF'

Done. Next:
  1. DNS: A records for www.mrfacility.in and mrfacility.in -> this VPS's IP
  2. HTTPS: apt install -y certbot python3-certbot-nginx
            certbot --nginx -d www.mrfacility.in -d mrfacility.in
  3. Edit /opt/mrfacility-website/.env (SMTP_*), then: docker compose up -d --build
EOF
