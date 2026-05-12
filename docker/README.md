# Deployment

The portfolio ships as a single Docker container — the Angular Universal SSR app on Node 22. The container is reverse-proxied by the host's existing **Caddy**, which already terminates TLS for multiple apps on this VM. No new Caddy instance is introduced.

## Architecture

```
              (Internet)
                   │
                   ▼
        ┌─────────────────────┐
        │   Caddy on the VM   │  ◄── existing, shared across all apps
        │   (TLS + HTTP/3)    │
        └─────────────────────┘
                   │
              127.0.0.1:4010
                   │
                   ▼
        ┌─────────────────────┐
        │   web-portfolio     │  ◄── this repo's container
        │   Angular 21 SSR    │
        └─────────────────────┘
```

The container binds to `127.0.0.1:4010` only — it is **not** reachable from the public internet directly.

## Files

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage build: install + `ng build` → minimal Node runtime serving `dist/web-portfolio/server/server.mjs`. |
| `docker-compose.prod.yml` | Single-service compose used on the VM. Pulls the image tag built by CI. |
| `caddy/karabinos.dev.caddy` | Caddy site snippet — drop into the host's `sites-enabled` directory. Owns only this domain. |

## One-time VM setup

1. **Install Docker** (engine + compose plugin) if not already on the VM.
2. **Make sure the host Caddy imports sites-enabled.** In `/etc/caddy/Caddyfile`:

   ```
   import /etc/caddy/sites-enabled/*.caddy
   ```

3. **Create the deploy directory** owned by the SSH user:

   ```bash
   sudo mkdir -p /opt/web-portfolio
   sudo chown $USER:$USER /opt/web-portfolio
   ```

4. **Grant the deploy user** permission to (a) install files into Caddy's sites dir and (b) reload Caddy. Either:
   - Add an entry to `/etc/sudoers.d/web-portfolio` granting `NOPASSWD` on `/usr/bin/install` for the Caddy dir and `/bin/systemctl reload caddy`, or
   - Use ACLs so the user owns the Caddy sites-enabled directory.

5. **Point DNS** for `karabinos.dev` (or whichever domain you choose) at the VM. Edit the `karabinos.dev` lines in `caddy/karabinos.dev.caddy` if you use a different hostname.

## GitHub repository secrets

Set these in **Settings → Secrets and variables → Actions**:

| Secret | Description |
|--------|-------------|
| `DEPLOY_HOST` | VM hostname or IP |
| `DEPLOY_USER` | SSH user that owns `/opt/web-portfolio` and can reload Caddy |
| `DEPLOY_PORT` | (optional) SSH port if not 22 |
| `DEPLOY_SSH_KEY` | Private SSH key (PEM) for `DEPLOY_USER` |
| `DEPLOY_PATH` | Absolute path on the VM, e.g. `/opt/web-portfolio` |
| `CADDY_SITES_DIR` | Path Caddy imports, e.g. `/etc/caddy/sites-enabled` |
| `GHCR_USER` | GitHub username (image puller) |
| `GHCR_READ_TOKEN` | A PAT with `read:packages` so the VM can pull from GHCR |

The workflow uses `GITHUB_TOKEN` for *pushing* the image — no extra secret needed there.

## Deploy flow

1. **Push to `main`** (or trigger manually). `Build & Deploy` workflow runs.
2. **Build job** builds a `linux/amd64` image and pushes it to `ghcr.io/<owner>/web-portfolio:latest` (and a SHA-tagged copy).
3. **Deploy job** SSHes into the VM:
   - Copies `docker-compose.prod.yml` and the Caddy snippet into `DEPLOY_PATH`.
   - Installs the Caddy snippet into `CADDY_SITES_DIR` — **only this app's site is touched**.
   - Pulls the new image and `docker compose up -d` (which only recreates this container, leaving any other compose stacks on the host alone).
   - `caddy validate` then `systemctl reload caddy` for a zero-downtime config reload.
   - Prunes dangling images to keep disk usage tidy.

## Rolling back

Find a previous image tag in GHCR:

```bash
docker pull ghcr.io/<owner>/web-portfolio:<old-sha>
IMAGE=ghcr.io/<owner>/web-portfolio:<old-sha> \
  docker compose -f /opt/web-portfolio/docker/docker-compose.prod.yml up -d
```

## Local test

```bash
docker build -f docker/Dockerfile -t web-portfolio:dev .
docker run --rm -p 4000:4000 web-portfolio:dev
# Open http://localhost:4000
```
