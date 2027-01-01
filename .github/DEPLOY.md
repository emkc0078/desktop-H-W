# CI (GitHub Actions)

## Pull requests / every push (including `master`)
- Install, lint, Vite build
- **Does not** bump the version, publish installers, or sync the server

## Manual release (**workflow_dispatch** on `master` only)
Start this only when you want a new installer:
1. GitHub → **Actions** → **CI** → **Run workflow**
2. Choose branch **`master`**
3. Pick target: `both`, `windows`, or `macos`
4. Run workflow

Then the job:
1. Bump `package.json` patch version from the latest `master` tip, commit with `[skip ci]`, and push (retries on non-fast-forward if master moved)
2. Build Windows installers on `windows-latest`
3. Publish a **GitHub Release** (`electron-builder --publish always`) with only the files the app uses:
   - `HafezWayDashboard-Setup-x.y.z.exe` (Windows installer)
   - `HafezWayDashboard-Setup-x.y.z.exe.blockmap` and `latest.yml` (Windows updater / server mirror)
   - `HafezWayDashboard-x.y.z-arm64.dmg` and `HafezWayDashboard-x.y.z-x64.dmg` (macOS installers)
   - `latest-mac.yml` (macOS updater)
   ZIP archives and extra `.dmg.blockmap` files are not published.
4. Optionally mirror the release onto `hafezway.com` via `POST /api/desktop-updates/sync-ci` when `DESKTOP_UPDATES_SYNC_SECRET` is set

Uses the built-in `GITHUB_TOKEN` (`permissions: contents: write`). No personal `GH_TOKEN` secret is required for Actions.

## Auto-update for installed apps
1. Packaged installs check for a newer version (GitHub publish remains the source of truth).
2. When an update is available, the dashboard asks the API host to **download that release from GitHub onto the server** and keep the newest **4** copies (current + 3 previous); older files are deleted.
3. In-app download uses the mirrored file on the server (with a progress bar).
4. **Logs & system → Server**: list mirrored versions and **copy the shareable page** (progress + completion notice):
   `https://hafezway.com/api/desktop-updates/download/HafezWayDashboard-Setup-X.Y.Z.exe`
   Opening the raw `/files/…exe` URL in a browser redirects to that page.
5. Optional nginx alias: `/downloads/admin/` → `/var/www/hafezway-downloads/admin/`

## Server env (back-hafezWay)
| Variable | Purpose |
|----------|---------|
| `DESKTOP_UPDATES_DIR` | Mirror directory (default `/var/www/hafezway-downloads/admin`) |
| `DESKTOP_UPDATES_KEEP_COUNT` | How many versions to keep (minimum **4**) |
| `DESKTOP_UPDATES_GITHUB_TOKEN` / `GH_TOKEN` | Needed only if the desktop repo is private |
| `DESKTOP_UPDATES_SYNC_SECRET` | Optional shared secret for CI sync |
| `DESKTOP_UPDATES_USE_NGINX=true` | Prefer `/downloads/admin` URLs after nginx is updated |

## Local publish (optional)
```bash
export GH_TOKEN='…'   # Contents: Read and write on this repo
npm run release:win
```

This Electron app is **not** deployed under nginx as a web SPA.  
Installers are mirrored under `/var/www/hafezway-downloads/admin` by the API.  
Server deploy for API + web app is documented in `back-hafezWay/deploy/GITHUB_ACTIONS.md`.
