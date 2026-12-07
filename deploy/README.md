# VPS deployment — www.mrfacility.in

```
GitHub (main) ──push──▶ GitHub Actions ──SSH──▶ Ubuntu VPS
                         build check            /opt/mrfacility-website
                                                git reset → docker compose build → up
                                                container :3000 ◀── 127.0.0.1:3005 ◀── Nginx + HTTPS ◀── www.mrfacility.in
```

| Setting | Value |
|---|---|
| Framework | Next.js 16, `output: "standalone"` |
| Image / container | `mrfacility-website:latest` / `mrfacility-website` |
| Ports | container `3000`, VPS `127.0.0.1:3005` (not public) |
| App folder on VPS | `/opt/mrfacility-website` |
| Runtime secrets | `/opt/mrfacility-website/.env` (never committed) |
| CI/CD | `.github/workflows/deploy.yml` on every push to `main` |

Files: [`Dockerfile`](../Dockerfile), [`compose.yaml`](../compose.yaml), [`.dockerignore`](../.dockerignore),
[`nginx/mrfacility-website.conf`](nginx/mrfacility-website.conf), [`vps-setup.sh`](vps-setup.sh).

> **Health checks need a browser user agent.** `proxy.ts` returns 403 to `curl/…`, `Wget`, `node-fetch`, etc.
> Use `curl -A "Mozilla/5.0" http://127.0.0.1:3005/` — a plain `curl` will always show 403.

---

## 1. Test locally (Windows, Docker Desktop)

```powershell
docker compose up -d --build
docker logs -f mrfacility-website
```

Open http://localhost:3005. Stop with `docker compose down`.

## 2. One-time VPS setup

SSH in (`ssh root@YOUR_VPS_IP`) and check what is already running:

```bash
docker ps
docker compose version
nginx -T | grep -E 'server_name|listen'
ss -lntp | grep 3005        # must be empty
```

**Private repository?** Give the VPS a read-only deploy key first:

```bash
ssh-keygen -t ed25519 -f /root/.ssh/mrfacility-website-readonly -N "" -C "mrfacility-website-readonly"
cat /root/.ssh/mrfacility-website-readonly.pub
# GitHub repo → Settings → Deploy keys → Add deploy key (write access OFF)
cat >> /root/.ssh/config <<'EOF'
Host github-mrfacility
    HostName github.com
    User git
    IdentityFile /root/.ssh/mrfacility-website-readonly
    IdentitiesOnly yes
EOF
chmod 600 /root/.ssh/config
ssh -T github-mrfacility     # "successfully authenticated"
```

Then run the setup script (clones, creates `.env`, builds, starts, installs the Nginx site):

```bash
# public repo
curl -fsSL -A "Mozilla/5.0" https://raw.githubusercontent.com/Brainbric-Innovations-Pvt-Ltd/Mr.facility_Website/main/deploy/vps-setup.sh -o /root/vps-setup.sh
bash /root/vps-setup.sh

# private repo: copy deploy/vps-setup.sh to the VPS (scp), then
REPO=git@github-mrfacility:Brainbric-Innovations-Pvt-Ltd/Mr.facility_Website.git bash /root/vps-setup.sh
```

Fill in the real SMTP values, then rebuild:

```bash
nano /opt/mrfacility-website/.env      # SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM, ADMIN_EMAIL
cd /opt/mrfacility-website && docker compose up -d --build
```

`NEXT_PUBLIC_*` values are baked in at build time and are visible in the browser — never put secrets in them.

## 3. DNS and HTTPS

| Type | Host | Value |
|---|---|---|
| A | `www` | VPS public IP |
| A | `@` | VPS public IP |

Allow ports 80 and 443 (`ufw allow 'Nginx Full'`). Once DNS resolves to the VPS:

```bash
apt update && apt install -y certbot python3-certbot-nginx
certbot --nginx -d www.mrfacility.in -d mrfacility.in --redirect
certbot renew --dry-run
```

`mrfacility.in` redirects to `https://www.mrfacility.in`.

## 4. GitHub Actions (automatic deploys)

On Windows, create a key only for deployments:

```powershell
ssh-keygen -t ed25519 -C "github-actions-mrfacility" -f "$HOME\.ssh\mrfacility_github_actions"
Get-Content "$HOME\.ssh\mrfacility_github_actions.pub"
```

Append that public key as a new line in `/root/.ssh/authorized_keys` on the VPS (keep the existing lines).

Get the VPS host fingerprint, and compare it with `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` run on the VPS itself:

```powershell
ssh-keyscan -t ed25519 YOUR_VPS_IP > "$env:TEMP\vps_hostkey"; ssh-keygen -lf "$env:TEMP\vps_hostkey"
```

GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|---|---|
| `VPS_HOST` | VPS public IP |
| `VPS_USER` | `root` (or a dedicated user in the `docker` group) |
| `VPS_SSH_KEY` | contents of `mrfacility_github_actions` (the private key, all lines) |
| `VPS_FINGERPRINT` | the `SHA256:…` value from above |
| `VPS_PORT` | optional, only if SSH is not on 22 |

Then push to `main` (or **Actions → MrFacility Website CI/CD → Run workflow**). The workflow builds the site on
GitHub first; a broken build never reaches the VPS.

## 5. Daily workflow

```powershell
git add .
git commit -m "Update website"
git push origin main
```

GitHub Actions deploys it in a few minutes.

## 6. Operations (on the VPS)

| Task | Command |
|---|---|
| Status | `docker ps --filter name=mrfacility-website` |
| Logs | `docker logs -f mrfacility-website` |
| Restart | `docker restart mrfacility-website` |
| Rebuild by hand | `cd /opt/mrfacility-website && docker compose up -d --build` |
| Stop | `cd /opt/mrfacility-website && docker compose down` |
| Local check | `curl -I -A "Mozilla/5.0" http://127.0.0.1:3005/` |
| Nginx | `nginx -t && systemctl reload nginx` |
| Disk | `docker system df` · `docker image prune -f` |

**Roll back** to an earlier commit: `cd /opt/mrfacility-website && git reset --hard <commit> && docker compose up -d --build`
(the next push to `main` deploys `main` again).
