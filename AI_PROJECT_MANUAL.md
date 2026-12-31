# Linart Main Site - AI Project Manual

## LLM Rules

- Preferred language: Russian for explanations and UX guidance; keep commands/code in English.
- Keep this document updated after any change (add to Change Log, remove obsolete notes).
- Bump app version on each release: update `src/lib/app-version.ts` by +0.01.
- Do not include secrets or private tokens in docs or examples.

## CMS / Page Editor (Summary)

- Public pages are stored in the database: `Page`, `PageRevision`, `MediaAsset` (see `prisma/schema.prisma`).
- Blocks are JSON: `src/lib/editor/types.ts` and `src/lib/editor/factory.ts`.
- Rendering: `src/components/editor/page-renderer.tsx`.
- Public routes: `/` uses `src/app/page.tsx`, other pages use `src/app/p/[slug]/page.tsx`.
- Admin editor: `/admin/editor` (list + design settings) and `/admin/editor/[pageId]` (block editor).
- Admin APIs: `/api/admin/pages`, `/api/admin/media`, `/api/admin/translate`.
- Admin page APIs accept both page id and slug (fallback).
- Site-wide settings: `/api/site-config` stores `content`, `contentStyles`, and `theme`.
- Localization: `src/lib/translations/{en,de,ru}.ts` with `src/lib/i18n-config.ts`.
- Chat: `src/components/chat/chat-box.tsx`, anti-spam in `src/lib/actions/chat.ts`.

## Quick Edits

- Homepage blocks: Admin > Editor > Pages > Home > Edit blocks.
- Global theme (colors, background, font size, radius): Admin > Editor > Design & Theme.
- Global nav/footer/social/logo/background: Admin > Editor > Design & Theme.
- Media library: Admin > Editor > Media.

## Theme & Branding

- Theme values are stored in SiteConfig and applied globally.
- Theme CSS variables are set in `src/lib/theme-config.ts` and used by Tailwind in `src/app/globals.css`.
- `ThemeProvider` (`src/components/providers/theme-provider.tsx`) loads theme from `/api/site-config`.
- Public background visuals live in `src/components/layout/app-background.tsx` and `src/components/layout/background-video.tsx`.
- App version is displayed in admin footer and comes from `src/lib/app-version.ts`.

## Admin Access

- Admin access is controlled by `ADMIN_EMAILS` (comma-separated). If set, only those emails are admin.
- If `ADMIN_EMAILS` is empty, users with role `ADMIN` are allowed.

## Key Paths

- `src/app/page.tsx` (homepage)
- `src/app/p/[slug]/page.tsx` (public pages)
- `src/app/admin/editor/page.tsx` (editor dashboard)
- `src/app/admin/editor/[pageId]/page.tsx` (block editor)
- `src/components/editor/page-renderer.tsx` (public renderer)
- `src/components/editor/page-editor.tsx` (admin block editor)
- `src/components/editor/editor-dashboard.tsx` (admin dashboard + design settings)
- `src/lib/editor/types.ts` (block types)
- `src/lib/editor/seed.ts` (default pages)
- `src/lib/app-version.ts` (app version)
- `src/lib/theme-config.ts` (theme model + CSS vars)
- `src/components/providers/theme-provider.tsx` (global theme loader)
- `prisma/schema.prisma` (Page/PageRevision/MediaAsset/SiteConfig)
- `deploy.sh` (deployment script)
- `install.sh` (one-shot install)
- `docker-compose.yml` (runtime)
- `docker-compose.local.yml` (local dev)
- `scripts/local-test.ps1` (local DB + seed)
- `.github/workflows/docker.yml` (prebuilt image)

## Deployment & Updates

### VPS Info

- **IP:** `85.215.32.66`
- **App path:** `/opt/linart`
- **App port:** `3456` (port 8080 is occupied by `frps`)
- **SSH user:** `root`
- **SSH key:** local `~/.ssh/id_rsa` must be in VPS `~/.ssh/authorized_keys`

### Common Env

- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `AUTH_SECRET`, `ADMIN_EMAILS`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `LIBRETRANSLATE_URL`, `LIBRETRANSLATE_API_KEY` (optional)
- `LINART_PORT` (set to `3456` on VPS — port 8080 is taken by frps)
- `USE_PREBUILT_IMAGE`, `IMAGE_REF` (optional)
- `DEPLOY_REF` (optional checkout ref)

### Method A: VPS build (may fail on low memory)

- `./deploy.sh` pulls `master`, prompts Google keys, writes `.env`, builds Docker, waits for DB, runs Prisma `db push`.
- Cleanup is controlled by `CLEANUP_LEVEL`:
  - `off`: no cleanup
  - `safe` (default): prune containers/images and builder cache
  - `full`: additionally prune volumes and networks

### Method B: Prebuilt image (recommended for low memory)

- Build and push image via GitHub Actions (GHCR).
- On VPS: `USE_PREBUILT_IMAGE=1 IMAGE_REF=ghcr.io/vikinges/linmain:latest ./deploy.sh`.

### Method C: Local build + tar + docker load (recommended, tested on 2026-04-13)

This is the recommended method for our 4GB VPS. Build runs on your local PC, image is transferred as a tar file, loaded and started on VPS. No OOM risk.

#### Prerequisites (one-time setup)

1. Docker Desktop must be running on your PC.
2. Your local SSH key (`~/.ssh/id_rsa.pub`) must be added to VPS `~/.ssh/authorized_keys`:
   ```bash
   # On VPS:
   echo "<contents of your id_rsa.pub>" >> ~/.ssh/authorized_keys
   ```
3. Verify SSH works from your PC:
   ```powershell
   ssh root@85.215.32.66 "echo OK"
   ```

#### Step 1 — Build image locally (PowerShell on PC)

```powershell
cd d:\Code\linart_main_site
docker buildx build --platform linux/amd64 -t linart-web:local --load .
```

- `--platform linux/amd64` — required, VPS runs Linux x64
- `--load` — loads image into local Docker (not just build cache)
- Build takes ~2-3 min on first run, faster on subsequent (layer cache)

#### Step 2 — Save and upload to VPS (PowerShell on PC)

```powershell
docker save -o linart-web.tar linart-web:local
scp .\linart-web.tar root@85.215.32.66:/opt/linart/linart-web.tar
Remove-Item .\linart-web.tar -Force
```

- Tar is ~160MB, upload takes ~1-2 min depending on connection
- Local tar is deleted after upload to save disk space

#### Step 3 — Load and restart on VPS (SSH bash)

```bash
cd /opt/linart && \
docker compose --env-file .env down && \
docker load -i linart-web.tar && \
IMAGE_REF=linart-web:local docker compose --env-file .env up -d --no-build && \
docker compose --env-file .env exec -T web sh -lc "HOME=/tmp prisma db push --skip-generate --schema /app/prisma/schema.prisma" && \
rm -f /opt/linart/linart-web.tar && \
echo "DEPLOY OK"
```

- `down` — stops old containers (DB is also stopped briefly, ~5s downtime)
- `docker load` — imports image from tar file
- `IMAGE_REF=linart-web:local` — tells compose to use the locally loaded image
- `prisma db push` — applies any schema changes (safe if no changes)
- tar is deleted from VPS after successful deploy

#### Step 4 — Verify

```bash
ssh root@85.215.32.66 "docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'"
```

Expected output:
```
NAMES        STATUS         PORTS
linart_web   Up N seconds   0.0.0.0:3456->3000/tcp
linart_db    Up N minutes   0.0.0.0:5432->5432/tcp
```

Site is live at: `http://85.215.32.66:3456`

#### All-in-one (Steps 1–2 combined, PowerShell)

```powershell
cd d:\Code\linart_main_site
docker buildx build --platform linux/amd64 -t linart-web:local --load .
docker save -o linart-web.tar linart-web:local
scp .\linart-web.tar root@85.215.32.66:/opt/linart/linart-web.tar
Remove-Item .\linart-web.tar -Force
```

Then SSH to VPS and run Step 3.

### Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `npm run build` fails on Windows | Turbopack symlink permissions | Use Docker build (Method C) |
| `Permission denied` on scp/ssh | SSH key not in authorized_keys | Add `~/.ssh/id_rsa.pub` to VPS `authorized_keys` |
| Port already in use | Port 8080 taken by frps | Use port 3456 (`LINART_PORT=3456` in `/opt/linart/.env`) |
| OOM during build on VPS | Low RAM | Use Method C (local build) |
| `docker load` slow | Large image (~160MB) | Normal, wait 1-2 min |

## Local Testing

- PowerShell: `.\scripts\local-test.ps1` (builds DB, runs prisma push + seed).
- Local compose: `docker compose -f docker-compose.local.yml up -d`.
- Dev server: `npm run dev` (uses Next dev).

## Admin Navigation

- Editor is the primary content editor.
- Legacy `/admin/content` and `/admin/appearance` redirect to `/admin/editor`.
- Sidebar should scroll if the menu exceeds screen height (see `src/components/admin/sidebar.tsx`).

## Known Issues

- Low-memory VPS builds may fail (OOM). Use prebuilt image or local tar method.
- On Windows, `npm run build` can fail due to Turbopack symlink permissions. Prefer Docker for production builds.
- Port 80 is often occupied on VPS. Use `LINART_PORT=8080` and reverse proxy (nginx) for `linart.club`.

## Home Page Structure

The home page blocks are defined in `src/lib/editor/seed.ts` and rendered in order:

1. **hero** — HeroBlock — trust strip (`highlights`: Servers in Bavaria · GDPR by design · own hardware, no US cloud · self-hosted AI, editable in the block editor) and the "LinArt Labs" positioning (badge "Hosted in Bavaria · No US cloud", one promise, CTAs → `#projects` / `#contact`)
2. **iot-server** — ProjectBlock, layout **showcase** — Linart IoT Cloud: real home-screen screenshot (`public/assets/iot-cloud-home.jpeg`, test account, family names / town / door warning hidden in the DOM only), 3 steps, prices from the public catalog (`/api/plans`: free 1 device, home from €12/year, developers from €49/year). CTA → host.crm-iot.com/tarife, secondary → iOS app. Badge: Live
3. **crm-iot** — ProjectBlock, layout **showcase** — CRM-IoT host app for rentals (open beta, free for testers): text + 3 "how it works" steps, real host-calendar screenshot (`public/assets/crm-iot-host-calendar.jpeg`) in a browser frame; CTA "Request free tester access" → `/tester` (form, see below) — tester access is unlocked by hand; secondary → host guide in the visitor's language (`secondaryLink.urlByLang`: `/manuals/app/{en/,ru/}rentals-host.html`). The copy shows the price after the beta (€15 per unit / month, €160 / year — public in host.crm-iot.com `/api/plans` since v4.55.0). Badge: pilot (blue) "Open beta · free for testers"
4. **cloud-services** — ProjectBlock — Immich + Nextcloud (nex.crm-iot.com) + ColdArt/GitLab/RustDesk; main CTA = mailto invite, secondary = /login. Badge: Live
5. **coldart** — ProjectBlock — ColdART remote access & zero trust (zerotrust.crm-iot.com; free remote-support sessions + commercial control plane)
5b. **duet** — ProjectBlock, layout **showcase** — LinArt Duet, the free Windows file manager; badge tone **free** (emerald, "Completely free"); CTA → `/duet` (download page, see "LinArt Duet downloads")
5c. **cut** — ProjectBlock, layout **showcase** — LinArt Cut, the free video editor for Windows; badge tone **free**; CTA → `/cut` (see "LinArt Cut downloads")
5d. **cut-story** — CutStoryBlock (added by migration, right before `open-source`) — why LinArt Cut is free, gallery, how to help
6. **portfolio** — PortfolioBlock — cards: AI Consultant (first), Smart Hub Store, QR Generator, **NFC QR Business Card 3D Maker (iOS)**, **Smart Home IoT Dashboard (iOS)**, LinArt ID, Commercial Hub, Local LLM lab
7. **entertainment** — PortfolioBlock — title "Kids Lab": Monster Apocalypse (monst.crm-iot.com) and Boat Shutter (boat.crm-iot.com), browser games built by the kids, free
8. **about** — RichTextBlock — the personal story that used to be the hero + the three "pillars"
9. **callout** — CtaBlock — "Let's Team Up" (button "Contact us" → `#contact`)
10. **contact** — ContactBlock — vladimir@linart.club, Spalt / Bavaria

Project blocks (`project`) render as dark gradient feature cards. `layout: "showcase"` (v1.25) puts the text and the numbered `steps` side by side and shows the image full width below in a browser-window frame whose address bar shows `showcaseUrl`; use it for wide product screenshots. Each has an optional `badge` (label + tone: live / pilot / dev / soon / free / none — blocks without one show the legacy green "Live") and an optional `secondaryLink` (second button). Both are editable in the admin block editor.

**Brand marks (v1.31).** Project blocks and portfolio items have an optional `logo`: a key from `BRAND_KEYS` in `src/components/brand/brand-mark.tsx` or an image URL (editable in the block editor, with a preview). Real logos where the product has one — ColdART (the animated mountains from the ColdART repo, `deploy/scripts/coldart-50x.html`; CSS `.ca-*` in `globals.css`), Duet (`/assets/duet/icon.png`), the iOS app icons (`/assets/brands/*.png`, cropped from the App Store artwork), Smart Hub Store (shopiot `favicon.svg`), AI Consultant (the 3×3 grid), LinArt ID (variant 1a "key in the pencil" of the Claude Design file "Linart ID Logo", accent `#0f766e`; the portfolio card without an image shows the full LINART ID lockup); a tile in the product colour with a glyph for the rest. A project block with `logo: "coldart"` and no image shows the big animated ColdART lockup; another logo without an image shows the mark large. Optional `features` on a project block render as a row of capability cards (icon, accent `"r,g,b"`, kicker, title, text) — used for ColdART, texts from the crm-iot.com sign-in gallery (`features-data.js`). New product → add a key + tile in `brand-mark.tsx` and a mapping in `BRAND_BY_BLOCK_ID` / `BRAND_BY_LINK` (`migrations.ts`).

The **Community Chat** block was removed from the home page in v1.24 (login-only chat on a showcase page; the AI consultant widget covers visitor questions). The `chat` block type, `ChatBox` and `/admin/chat` still exist and the dashboard keeps its chat.

### Live-content migrations (`src/lib/editor/migrations.ts`)

The home page is edited in the DB, so content fixes cannot ship as seed changes alone. `runHomeMigrations()` is called from `ensureDefaultPages()` on every request; it reads `SiteConfig["homeMigrations"].applied` and applies each pending migration once, writing a new `PageRevision` that is published and set as draft. Migrations run in order and share one new revision: `v1.24-showcase`, then `v1.25-crm-iot-beta` (turns the CRM-IoT card into the showcase layout, only while it still has the "In development" badge). `v1.24-showcase` fixes anchors/labels/contact, strips dead hosts (host.linart.club, cloud.crm-iot.com), adds the ColdART block, the two iOS app cards, LinArt ID, Kids Lab and the About block, and removes the chat block. To re-run a migration on a server, delete its name from the `applied` array in that SiteConfig row.

**Anchors:** the renderer puts `id="projects"` on the first project/portfolio block, so hero and nav "View Projects" links always resolve; every other section gets `id={block.id}` (`#contact` is fixed).

To reset the home page to the current seed (e.g. after code changes), delete the page from DB — on next request `ensureDefaultPages()` recreates it:
```bash
cd /opt/linart && docker compose --env-file .env exec -T db psql -U postgres -d linart -c "DELETE FROM \"PageRevision\"; DELETE FROM \"Page\";"
```
Then visit the site — it auto-recreates from seed on first request.

### Drag-and-Drop in Admin Editor
Already implemented via `@dnd-kit/core` + `@dnd-kit/sortable` in `src/components/editor/page-editor.tsx`.
Use the `GripVertical` handle (⠿) on each block to drag and reorder. No extra setup needed.

## LinArt Duet downloads (`/duet`)

LinArt Duet is our free two-pane file manager for Windows (repo `C:\Code\filemanger`, GitLab `linart-labs/linartduet`). The installed apps poll **`https://linart.club/duet/update.json`** every 20 h, so the file names and the feed format are a contract with the app.

- Files live on the VPS in **`/opt/linart/duet`** (compose volume `./duet:/app/duet:ro`, not in the image, not in git): `update.json` + `LinArtDuet-Setup-<version>.exe`. Old setup files may stay; only `update.json` decides what is current.
- `src/app/duet/[file]/route.ts` serves them: `update.json` with `no-cache`, `.exe` as attachment with Range (resumable), `/duet/download` = 302 to the current setup (stable link for e-mails / other sites). Names are whitelisted (`DUET_FILE_NAME`), no sub-folders.
- `src/lib/duet.ts` reads `update.json`, **verifies the ECDSA P-256 signature** with the public release key (same key as in the app's `UpdateService.cs`) and only then shows version / size / date / SHA-256 / notes on `/duet` (`src/components/duet/duet-landing.tsx`, EN/DE/RU). An invalid or missing feed → "Download coming soon", no broken link. Cached 60 s in memory.
- Screenshots: `public/assets/duet/` from the filemanger repo `release\showcase\` (demo data under `C:\Demo` only — never use test snapshots, they show `C:\Users\…` paths). `HERO_SHOTS` (main window per language) and `GALLERY` in the landing component; `main-en.png` is also the home card image.

**Publishing a new version** (after `build-release.ps1` in the filemanger repo made `release\<version>\`; the private signing key never leaves the laptop):
```bash
scp "C:/Code/filemanger/release/<v>/LinArtDuet-Setup-<v>.exe" root@85.215.32.66:/opt/linart/duet/   # exe FIRST
scp "C:/Code/filemanger/release/<v>/update.json" root@85.215.32.66:/opt/linart/duet/update.json     # then the feed
curl -s https://linart.club/duet/download -o /dev/null -w '%{redirect_url}\n'   # → the new setup
```
Upload the exe before `update.json`, otherwise apps see a version whose file is not there yet. No site rebuild needed.

## LinArt Cut downloads (`/cut`)

LinArt Cut is our free video editor for Windows (up to version 2.4 called LinArt Voice). The installed programs ask **`https://linart.club/cut/update.json`** once a day; the feed format is a contract with them and is described in `docs/v20/update.md` of the program.

- Files live on the VPS in **`/opt/linart/cut`** (compose volume `./cut:/app/cut:ro`, not in the image, not in git): `update.json`, `LinArtCut-<version>.zip` (about 0.8 GB) and `LinArtCut-<version>.files.json.gz`. Two versions need about 1.6 GB, plus 0.8 GB while a new one is being uploaded.
- `src/app/cut/[file]/route.ts` serves them. `update.json` is `no-cache`; the zip has Range, because an installed program reads only the parts that are new. Nothing in front of the app may compress or change these files (`no-transform`): their checksums are signed. `/cut/download` = 302 to the current zip.
- `src/lib/cut.ts` checks the ECDSA P-256 signature and the file size. **`RELEASE_PUBLIC_KEY` is empty until the key is made together with the owner**; it is a key of its own, not the one of LinArt Duet. No key, no feed or a wrong signature → the page says "Coming soon". `CUT_PUBLIC_KEY` (env) is for local tests with a throw-away key only.
- **Zip on another server:** with `CUT_DOWNLOAD_BASE` (https folder address, e.g. the own server) `/cut/<zip>` answers 302 to `<base><file name>`. `CUT_DOWNLOAD_MIRROR` is asked when the first does not answer; a zip that is still in `./cut` is the last resort, else 503. Before redirecting the site asks the server with HEAD (remembered 60 s): status 200, exactly the signed size, `Accept-Ranges: bytes`. That server must also send `Content-Disposition: attachment`, support Range and not compress. `update.json` and `*.files.json.gz` always stay on this site. Both settings empty = as before.
- `/duet/linart-voice.json` → 302 to `/cut/update.json`: programs up to 2.4 ask there. They read the plain fields next to the signed ones and only open the page.
- Page: `src/components/cut/` (EN / DE / RU). Films are listed in `cut-films.ts` and shown only when `public/assets/cut/<id>_en.mp4` exists; a topic with a film hides the still picture of the same topic. Pictures and films are made by `tools/site_films/film.py` of the program: English window, drawn footage only, no people.
- The support button is a plain link to PayPal: no script, no tracking (`SUPPORT_URL` in `src/lib/cut-links.ts`; `REPO_URL` there is empty until the public repository exists).
- The first click on Download opens an offer to support the project (`cut-download.tsx`); the download starts by itself after 5 s, at once with "Download now", and exactly once. Closing the panel = no download. Later downloads in the same browser start at once (localStorage). Without JavaScript the button is `/cut/download`; that link and the updates of the program never show the offer.
- Say only what the program does. Requirements and the internet texts are the same as in its "About us" (`linartvoice/docs/about_*.md`); change them together.
- Keep apart what the program does itself with the mouse (`giftsBy` and all below it) and what a connected model or agent does (`many`, `by`). A film draft from one main thought is work of the connected model; never present it as a function of the program alone.
- Privacy wording: never without limits ("nothing leaves the computer", "no internet", "no telemetry"). True is: LinArt Cut itself does not send videos, photos and voice recordings anywhere; editing and saving work without the internet. The cases in which something goes online are the list "When the program goes online" in `cut-landing.tsx`.

**Publishing a new version:** `python tools/release_cut.py` in the program's repository (pack → check → upload; a dry run unless `--really-upload`, blocked while the licence points are open). It uploads zip and list first and `update.json` last. No site rebuild needed.

## Tester requests (CRM-IoT open beta)

- **Owner notification:** after saving, `src/lib/tester-notify.ts` POSTs the request to host.crm-iot.com `/api/integrations/linart/tester-request` (Bearer token), which sends an e-mail to OPERATOR_EMAIL and a push to the owner. Env on the VPS: `TESTER_NOTIFY_URL`, `TESTER_NOTIFY_TOKEN` (passed through `docker-compose.yml`; empty = off; 5 s timeout, never blocks the form). The token lives only in the VPS `.env`, in host.crm-iot.com `.env.crm` (`LINART_TESTER_NOTIFY_TOKEN`) and in `C:\Users\video\.linart\tester_notify_token` on the owner's laptop — never paste it into chats or commits.

- Public form: `/tester` (`src/app/tester/page.tsx` → `src/components/tester/tester-form.tsx` inside `PublicPage` via `renderExtra`). EN/DE/RU; `?lang=de|en|ru` in any public URL picks the language (used by links from host.crm-iot.com).
- Asks: name, e-mail, phone, company, what is rented (flat / house / hotel / boarding / rooms / vehicle / sauna), units, channels, **location** (address search via OSM Nominatim, "use my location", or a click on the map; the pin is draggable; the address is filled back from the pin) and **"Would you like to use our automation in your hotel or rental?"** — smart locks, air-quality sensors, heating control, AC control, or software only.
- The map (`src/components/tester/linart-map.tsx`, Leaflet + OpenStreetMap tiles darkened by `.linart-dark-tiles` in `globals.css`) loads only after a click (privacy). CARTO basemaps need an API key now — do not switch back without one.
- API: `POST /api/tester-request` (route handler; honeypot + min fill time + 5 requests/hour per IP in memory + one request per e-mail per 10 min; IP is not stored). Validation shared in `src/lib/tester-request.ts` (no Prisma import — used by client code).
- Storage: Prisma model `TesterRequest` → **deploy must run `prisma db push`** (Method C step 3 does).
- Admin: `/admin/requests` ("Tester requests" in the sidebar) — all requests as pins on a map coloured by status (new / contacted / granted / declined), list with interests and channels, status select, internal note, delete. `GET /api/admin/tester-requests`, `PATCH|DELETE /api/admin/tester-requests/[id]`.
- No e-mail notification yet (the app has no SMTP) — check the admin page.

## Legal Pages & Compliance (German Law)

Legal pages are auto-created by `ensureStaticPage()` in `seed.ts` on first startup.
They are **NOT overwritten** on subsequent restarts — admin edits persist.

| Page | URL | Auto-created | Required by |
|------|-----|-------------|-------------|
| Impressum | `/p/impressum` | ✅ Yes | DDG § 5 — mandatory for any German commercial/professional site |
| Datenschutz | `/p/datenschutz` | ✅ Yes | DSGVO Art. 13/14 — mandatory for all sites processing EU user data |

Footer links to both pages are in `src/components/editor/public-page.tsx` (always visible, all languages).

### Which services need their own legal pages?

Each subdomain running as an independent service must have its own Impressum and Datenschutz reachable within max 2 clicks.

| Service | URL | Impressum needed? | Datenschutz needed? | Notes |
|---|---|---|---|---|
| Main site | linart.club | ✅ Done | ✅ Done | Covered by `/p/impressum`, `/p/datenschutz` |
| IoT Platform | host.crm-iot.com (host.linart.club is retired, returns 530) | ✅ Yes | ✅ Yes | Separate service — add own legal footer |
| QR Generator | qr.linart.club | ✅ Yes | ✅ Yes | Separate service — add own legal pages |
| Photo cloud | photo.linart.club | ✅ Yes | ✅ Yes | Immich — add legal or restrict to invited users only |
| Nextcloud | cloud.crm-iot.com | ✅ Yes | ✅ Yes | Add legal pages if non-admin users access it |
| Commercial Hub | hub.linart.club | ⚠️ Yes | ⚠️ Yes | Password-protected lowers risk but doesn't remove obligation |
| CRM-IoT platform | crm-iot.com | ✅ Yes | ✅ Yes | B2B + paid — also needs AGB and Widerrufsbelehrung |
| Minecraft map | embedded | — | — | Embedded iframe within linart.club — covered by main policy |

### What's still missing legally

| Item | Priority | When needed |
|---|---|---|
| **AGB** (Terms of Service) | ⚠️ High | Required once payment flow exists (IoT subscriptions, smart lock sales) |
| **Widerrufsbelehrung** | ⚠️ High | Right of withdrawal (14 days) for B2C digital services — add at checkout |
| Cookie Banner | ℹ️ Not yet | Only needed if tracking/analytics cookies are added (currently none) |
| Legal pages per subdomain | ⚠️ Medium | Each subdomain service needs its own Impressum + Datenschutz |

### Key legal facts to remember

- **Applicable law**: DDG (Digitale-Dienste-Gesetz, replaces TMG since 2024) — use DDG in all texts, not TMG
- **Privacy regulation**: DSGVO + TDDDG (formerly TTDSG for cookies)
- **Hosting provider**: 1&1 IONOS SE, Elgendorfer Str. 57, 56410 Montabaur — must be named in Datenschutz with AVV note (Art. 28 DSGVO)
- **IoT/computation server**: Own server in Bavaria, Germany — separate from IONOS web hosting
- **Supervisory authority (Bavaria)**: BayLDA, Promenade 27, 91522 Ansbach, www.lda.bayern.de
- **Steuernummer**: NOT published — not mandatory, sensitive data; publish only if you get a Umsatzsteuer-ID (VAT ID)
- **EU OS Platform link**: Required in Impressum since we offer services to consumers — https://ec.europa.eu/consumers/odr/
- **YouTube embeds**: Must be mentioned in Datenschutz; use `youtube-nocookie.com` domain

## Change Log

### 2026-12-31 (v1.42) — LinArt Cut: information page with story and gallery, no download yet (branch `feat/cut-story-merged`)

- New block type **`cutStory`** (`src/components/cut/cut-story.tsx`, gallery `cut-gallery.tsx`, all words and pictures in `src/lib/cut-story.ts`, EN / DE / RU). Home: migration `v1.41-cut-story` puts it right before `open-source`. The same component is the opening of `/cut`. In the block editor title, lead and story can be overwritten; empty = built-in text.
- `[words](key)` in the story are links (`CUT_LINKS`). "Our consultant" opens the chat of the site (button `.lac-btn` in the open shadow root of `[data-linart-widget]`); without the widget the link leads to ai.crm-iot.com.
- 8K export: one switch, `MAX_8K` in `src/lib/cut-8k.ts` (headline, "what's the catch", features, requirements, search title). `false` = earlier headline and "up to 4K". On the live site `true` only with a release that really saves 8K in the free program. Never write that 360° footage becomes 8K: a 16:9 view out of an Osmo 360 recording holds about 2300 real pixels in width at 90° (1450 at 65°, 2700 at 100°); "360° footage in 4K export" is fine. No export time for 8K better than measured (laptop, short files: about 10 to 17 minutes per minute of film at 30 fps, about 18 at 60 fps).
- The IoT cloud card and the words "our own clouds" lead to https://host.crm-iot.com/ in a new tab (`CLOUD_URL` in `src/lib/cut-story.ts`).
- Without a release (no valid signed `update.json`) the page is an information page: words in `src/lib/cut-soon.ts`, one honest line and the channel instead of a button, no install steps, no licence part, no note on the first version, no `offers` in the structured data. With a release all of that comes back by itself. The home page has only the large section (`cut-story`, before `open-source`), no separate card.
- First public version: one switch, `FIRST_VERSION` in `src/lib/cut-first-version.ts` (mark at the download button, block about state, warranty and liability with the fault report). The legal sentences follow the licence text of the program.
- Licence wording: one switch, the file named in `src/lib/cut-licence/index.ts` (`./code-later` shown: free program, code not public yet; `./source-available`; `./gpl`). Only the chosen mode reaches the browser; "open source" may be written only in `gpl.ts`.
- Order of the story: headline, picture, "filmed a lot, no time to edit" (own language model through the agent connector), six features, "what's the catch", why, gallery, what is allowed, other products, support. The saving of tokens is a measured one (30.12.2026, LinArt Cut 2.6.3): always with the comparison, what it depends on and the footnote "how we measured".
- Loops and stills (`hero`, `film_*`, `*_loop`, `steady`, `/cut` films `say`, `dissolve`) are silent cuts from the films published on the channel LINART; links to the whole films: `FILMS` in `src/lib/cut-links.ts`, one address per language, Russian is the fallback and says so. Plain links, no YouTube player in the page. No recognisable people in these pictures; the page does not promise that the frame follows a person by itself.
- `/cut` has title, description, Open Graph and hreflang in EN / DE / RU (`?lang=`), and `SoftwareApplication` structured data: only true fields, version and download only with a release, never ratings.
- Download button in a file of its own (`cut-download-button.tsx`), used on `/cut` and on the home page.
- `CUT_DOWNLOAD_BASE` / `CUT_DOWNLOAD_MIRROR`: the zip may lie on another server, see "LinArt Cut downloads".

### 2026-12-24 (v1.36) — LinArt Cut, free video editor (branch `feat/linart-cut`, not deployed)

- New page **`/cut`** (EN / DE / RU): lock-up, download or "Coming soon", films, features, requirements, what goes over the internet, install steps with the SmartScreen hint, support button, licences.
- Update / download folder `/cut/<file>` from the `/opt/linart/cut` volume with a signed feed; old address `/duet/linart-voice.json` redirects to it (see "LinArt Cut downloads").
- Brand key `cut`, sitemap. (The home card of this version was dropped before any deploy, see v1.41: one large section instead.)
- Before the first release: `mkdir /opt/linart/cut` on the VPS, the volume line in `docker-compose.yml`, the public release key in `src/lib/cut.ts`, and the open licence points in the program's `docs/v20/update.md`.

### 2026-12-25 (v1.37) — privacy page of LinArt Receipts

- New static page `/receipts/privacy` (EN/DE/RU, no database): privacy policy of the Android app `club.linart.receipts`. Google Play links to it, so the URL must stay.

### 2026-12-25 (v1.36) — 14-day returns

- The device card said "30-day returns"; the shop's Widerrufsbelehrung says 14 days. Migration `v1.36-returns-14-days` fixes the live text in EN/DE/RU.

### 2026-12-12 (v1.35) — ProAV Control app

- New portfolio card **ProAV Control by LinArt (iOS / iPad)** (App Store id6812634571, paid one-time purchase; the copy names no price on purpose — the owner is changing it): NovaStar control + CA-410 calibration assistant. Placed after LSC LED Doc by migration `v1.35-proav-control` (seed too). Banner `public/assets/app-proav-control.jpg` (App Store screenshots, demo data), icon `public/assets/brands/proav.png`.

### 2026-12-11 (v1.33) — sales first: hardware on top, blocks sorted by priority

- New project block **hardware** right after the hero: Mini Display Hub v2 (real photo `public/assets/mini-display-hub-v2.jpg`, local IP blurred), €99 instead of €150, v1 €89, honest feature list (SCD30 NDIR CO₂, noise level only — nothing recorded, Apple Home / Home Assistant, offline, sound alarm). Main button → shop product page per language.
- Project blocks: optional `linkUrlByLang` for the main button (renderer + block editor field), like `secondaryLink.urlByLang`.
- CRM-IoT card gets the Mini Rental Kit paragraph (€389: v2, lock with keypad, 3 Zigbee plugs, LockerHub, ZigHub, 6 months cloud for 1 property); "LockHub" → "LockerHub" everywhere.
- Hero names the hardware (new subtitle / description, CTA "See devices" → `#projects` = the hardware block). Meta title/description updated in `src/app/layout.tsx`.
- Portfolio "View Projects / Live maps…" → "AI & apps"; the duplicate "Smart Hub Store" card is removed (the hardware block links to the shop).
- Home order (`SALES_ORDER` in `migrations.ts`): hero, hardware, crm-iot, iot-server, coldart, portfolio, cloud-services, duet, entertainment, about, callout, contact; blocks added in the editor stay before "about".
- All iOS apps of the developer account are on the page: new cards **LiNet Gefahr-Mesh** (id6834845586) and **LSC LED Doc** (id6783413456) after the Smart Home app; banners `public/assets/app-linet-gefahr-mesh.jpg`, `app-lsc-led-doc.jpg` (App Store screenshots, demo data), icons in `public/assets/brands/`.
- New portfolio block **open-source** (after Duet): LinArt Diktat, Wissen, Belege, 3D Studio — github.com/Vikinges, Apache-2.0; brand keys `oss-*`, `linet`, `lsc-led-doc` in `brand-mark.tsx`.
- Live migration `v1.33-sales-first` (`applySalesFirstV133`, also applied to the seed); only replaces hero texts still equal to the v1.24 defaults.

### 2026-10-28 (v1.32) — company landline instead of any mobile

- The only published phone is the company landline **+49 9175 9069642** (`COMPANY_PHONE` in `migrations.ts`, owner 2026-10-28); the owner's mobile must not appear anywhere.
- Impressum ("Kontakt") and Datenschutz ("1. Verantwortlicher") get "Telefon: +49 9175 9069642" before the e-mail; the home contact block shows it (migrations `v1.32-company-landline`, seed texts too). Any spelling of the mobile is replaced by the landline. `tel:` links use the digits only.

### 2026-10-27 (v1.31) — brand marks for every product, ColdART logo + capabilities

- Every product card on the home page shows its own mark (`logo`, see "Brand marks" above): ColdART animated, Duet, IoT Cloud / Smart Home app icon, NFC QR app icon, AI Consultant grid, Smart Hub Store, LinArt ID, CRM-IoT, Private Cloud, QR Generator, Commercial Hub, LLM lab, Kids Lab games. The generic server icon is gone. Migration `v1.31-brand-logos` (also used by the seed) sets the logos and never overwrites one set in the editor.
- ColdART card: the big animated ColdART lockup instead of the server placeholder, plus 8 capability cards from crm-iot.com (EN / DE / RU).
- CRM-IoT mark in the `/tester` header.
- LinArt ID logo from the Claude Design file "Linart ID Logo" (variant 1a, keyhole in the third pencil): tile next to the title and the LINART ID lockup in the card.
- Fix: a language switch left icon buttons in the old language when the browser translated the page (Chrome / Edge page translation swaps text nodes) — blocks and the Duet landing are rebuilt per language, the tester form wraps its labels in spans.

### 2026-10-27 (v1.30) — LinArt Duet, free file manager

- New download page **`/duet`** for LinArt Duet 1.2.1 (free two-pane file manager for Windows): hero, "completely free", 12 features, install steps with the SmartScreen hint, details (Windows 10/11 x64, EN/DE/RU, portable mode, uninstall), release notes and SHA-256 from the signed `update.json`. In the sitemap.
- Update / download folder `/duet/<file>` from the `/opt/linart/duet` volume (see "LinArt Duet downloads"); range streaming shared with `/uploads` in `src/lib/file-response.ts`.
- Home: showcase block **duet** after ColdART (migration `v1.30-duet-file-manager`, seed too); new badge tone `free` (emerald), selectable in the editor.

### 2026-10-27 (v1.29) — LinArt AI Operator app

- New portfolio card **LinArt AI Operator (iOS)** — free operator console for LinArt AI Consultant (App Store id6799751631, German storefront link; the US lookup did not list it yet on 2026-10-27). Card image `public/assets/app-ai-operator.png`: app icon + two real App Store screenshots (demo data) in iPhone frames on the dark site background. Inserted right after the AI Consultant card by migration `v1.29-ai-operator-app`; seed has it too.
- App Store links checked on 2026-10-27 via the iTunes lookup API: Smart Home IoT Dashboard (id6782025663, v1.0.11) and NFC QR Business Card 3D Maker (id6785651800, v1.48) are live; their pages answer 200.

### 2026-10-12 (v1.28) — fixes from the re-audit

- Re-audit after v1.27: both reviews 6/10 (was 4/10). Fixed the three regressions they found: hero is now visible in the server-rendered HTML (`Reveal`/`RevealItem` `noFade`, LCP on mobile was delayed ~2 s by `opacity:0`); showcase steps are real `<li>` in the `<ol>` (`RevealItem as="li"`, Lighthouse list/listitem); side-layout project cards no longer overflow on phones (single grid column, `min-w-0`, image width capped with `max-width:100%` + aspect-ratio).

### 2026-10-12 (v1.27) — IoT showcase, trust strip, SEO, hardening, owner notifications

- IoT Cloud card → showcase (live home screen, steps, current prices); Private Cloud gets a service illustration instead of the site logo (`public/assets/private-cloud.jpeg`); hero trust strip; hero subtitle gradient #e2e8f0 → #7dd3fc (was grey on grey); background video poster `public/assets/bg-poster.jpg` (first frame). Live content via migrations `v1.27-iot-showcase-trust` and `v1.27-hero-style-poster` (SiteConfig contentStyles / theme, only when still on the old defaults).
- SEO: Open Graph / Twitter image `public/og-image.jpg` (1200×630, `summary_large_image`), `src/app/robots.ts`, `src/app/sitemap.ts`.
- Security headers in `next.config.ts`: HSTS (no includeSubDomains — other *.linart.club hosts are separate servers), nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, Permissions-Policy (geolocation and microphone only for self). No CSP yet.
- Tester requests notify the owner by e-mail + push through host.crm-iot.com (see "Tester requests").
- VPS: `.env` now has `IMAGE_REF=linart-web:local` (backups in `/opt/linart/backups/`), so a plain `docker compose up` keeps the current site.

### 2026-10-10 (v1.26) — tester request form with map

- **Deployed 2026-10-11** (Method C, only the `web` container recreated: `IMAGE_REF=linart-web:local docker compose --env-file .env up -d --no-build web`, then `prisma db push`). DB dump before the deploy: `/opt/linart/backups/linart-2026-10-11-pre-v1.26.sql.gz`. Rollback image still on the VPS: `ghcr.io/vikinges/linmain:latest` (v1.22). Note: `.env` on the VPS still says `IMAGE_REF=ghcr.io/vikinges/linmain:latest` — always pass `IMAGE_REF=linart-web:local` on the command line, or a plain `docker compose up` brings back v1.22.

- New `/tester` form for CRM-IoT tester access with a map pin for the property and the question about automation (locks, air-quality sensors, heating, AC); admin inbox `/admin/requests` with all pins on a map (see "Tester requests"). CRM-IoT card CTA → `/tester` (owner decision 2026-10-10: testers contact us, access is unlocked by hand).
- CRM-IoT card: host guide link per visitor language (EN/RU manuals live on host.crm-iot.com since v4.55.0), "(DE)" removed; price after the beta in the copy.
- Datenschutz: new section 7a (tester form, map, Nominatim), §14 hosts fixed (host.crm-iot.com, nex.crm-iot.com), "Stand: Oktober 2026" — seed + live migration `v1.26-datenschutz-tester` (`runDatenschutzMigration`). Section 7a should be checked by the lawyer like the rest of the page.
- Public pages: the UI language is now an external store (`useSyncExternalStore`) — no more hydration error for DE/RU visitors; `?lang=` support; `/favicon.ico` rewritten to `/logo.png`.
- Prisma: new model `TesterRequest` (needs `prisma db push` on deploy). New dependency `leaflet` (+ `@types/leaflet`).

### 2026-10-10 (v1.25) — CRM-IoT open beta

- CRM-IoT is live and free for testers. The home card becomes a **showcase**: badge "Open beta · free for testers", new EN/DE/RU copy built from the host manual (Today/Calendar/Bookings, door codes that keep working offline, guest card, cleaning & eco), 3 numbered steps (calendar → door code → guest & cleaner), a real screenshot of the host calendar in a browser frame. CTA "Request free tester access" → e-mail with a prefilled subject and three questions (owner decision: testers contact us, access is unlocked by hand — a self-registered account has no rentals workspace), secondary → host guide.
- Screenshot taken from the prod test account with test data; the sidebar (account e-mail) was hidden and the "E2E" prefix removed from unit names in the DOM only, nothing was changed on the server.
- Project blocks: new optional `layout` ("side" | "showcase"), `showcaseUrl`, `steps[]` — editable in the block editor (layout select, frame address, add/remove steps) and auto-translated.
- `runHomeMigrations` now runs a list of migrations in order and writes one revision; new migration `v1.25-crm-iot-beta` (`applyCrmBetaV125`). The dry-run script applies both.
- The rental price is not shown on the site: the Vermietung plan is not in the public `/api/plans` catalog yet.

### 2026-10-10 (v1.24) — showcase refresh after the site audit

- **Metadata:** real `<title>`/description/Open Graph/Twitter cards in `src/app/layout.tsx` (was "Create Next App"); favicon now `src/app/icon.png` (= public/logo.png); `<html lang>` follows the chosen UI language; `scroll-smooth`; `font-sans` (Geist) finally applied to `<body>`.
- **Renderer:** scroll-in animations via `src/components/editor/reveal.tsx` (framer-motion `whileInView`, respects `prefers-reduced-motion`); hover lift/glow on project and portfolio cards; project images now show on mobile (above the text); `sizes` on portfolio images; locked cards show a blurred image behind the lock; image-less portfolio cards get an icon tile instead of "Media not set."; empty portfolio sections are skipped.
- **Project blocks:** new optional `badge` (label + tone) and `secondaryLink` fields (`src/lib/editor/types.ts`), editable in the block editor, auto-translated with the rest of the block. The hard-coded green "Live" is now only the fallback.
- **Public page:** `#projects` anchor always resolves (first product block); mobile header no longer overlaps (brand text and Login hidden below `sm`, Login moved to the footer); soft colour glows behind the glass; language switcher shows EN/DE/RU text instead of flag emoji (Windows renders flags as letters); footer links ≥44 px tall with better contrast.
- **Background:** gradient underlay is always present (no black flash before the video), `poster`/`preload="metadata"` on the video.
- **Chat:** polling 3 s → 15 s and paused in background tabs.
- **Content migration `v1.24-showcase`** (see "Live-content migrations" above): LinArt Labs hero, ColdART block, iOS app cards (NFC QR Business Card 3D Maker, Smart Home IoT Dashboard), LinArt ID card, Kids Lab (Monster Apocalypse, Boat Shutter) instead of the dead Minecraft map, About block, Community Chat removed, callout button relabelled "Contact us", contact block filled (vladimir@linart.club, Spalt), CRM-IoT "🚧" paragraph replaced by the orange "In development" badge, Private Cloud links fixed (nex.crm-iot.com, zerotrust, git; `**markdown**` → `<strong>`), Smart Hub Store DE/RU texts and "Zum Shop / В магазин" labels, QR Generator proper RU/DE, AI Consultant and Local LLM cards localised, AI Consultant moved to the first card.
- **Seed/translations:** same defaults for fresh installs; brand name "LinArt Labs" (was "LInArt"); dead `ensureHomeHasQrProject` removed; `host.linart.club` → `host.crm-iot.com`.
- New static assets in `public/assets/`: App Store artwork for both apps and screenshots of the two games.

### 2026-08-16 (v1.23)

- New admin section **Plugins** (`/admin/plugins`): install and edit third-party `<script>` embeds — chat widgets, analytics, pixels — without a code change or a redeploy. Name, script URL, attribute pairs (`data-client` = `105`), enable/disable, hide-on-paths, hide-selector, and a live preview of the resulting tag.
- Stored in `SiteConfig` under the key `plugins` instead of a new table, so no Prisma migration is needed (`prisma db push` cannot be run on the server from here, and the VPS has 848 MB RAM). The list is a handful of rows — exactly what the existing key/value store is for.
- `src/lib/plugins.ts` holds types and pure helpers and must stay free of Prisma: client components import from it, so a Prisma import would land in the browser bundle. DB access lives in `src/lib/plugins-store.ts`.
- The root layout now reads the DB. `/login`, `/register`, `/dashboard` render statically, so the read is wrapped in try/catch — without it the production build (which has no database) would fail.
- Migration is transparent: until an admin presses Save, the list falls back to `AI_CONSULTANT_CLIENT_ID`, so the widget survives the upgrade untouched. After the first save the DB wins and the env var is ignored.
- `src/components/chat/ai-consultant.tsx` replaced by the generic `src/components/chat/site-plugins.tsx`.
- Script URLs are restricted to `http:`/`https:` (a `javascript:` URL would otherwise be injectable), and a rejected plugin returns an error instead of being dropped silently.

### 2026-08-16 (v1.22)

- The consultant widget now mounts into a **shadow root**, so the old hide rule (`.lac-btn` / `.lac-panel`) no longer reached it and the chat button would have covered the editor on `/admin/*`.
- `src/components/chat/ai-consultant.tsx` now hides the shadow **host** instead — `<div data-linart-widget="…">` sits in the light DOM. The old `.lac-*` selectors are kept for cached pre-shadow copies of `widget.js`.
- linart.club points at site **105** again (its own knowledge base), not the account site 27.

### 2026-08-15 (v1.21)

- Integrated the LinArt AI Consultant online chat widget (`src/components/chat/ai-consultant.tsx`, mounted in `src/app/layout.tsx`).
- Widget script is loaded from the consultant backend (`https://ai.crm-iot.com/widget.js`) with `data-client` / `data-api`; hidden on `/admin/*` so it does not overlap the editor UI.
- Config via runtime env: `AI_CONSULTANT_CLIENT_ID` (empty = widget disabled) and `AI_CONSULTANT_API_URL`; wired through `docker-compose.yml` and `deploy.sh` (which rewrites `.env` on every deploy).
- `data-client` is a **site id**, and sites are rows in the consultant's own `clients` table (`role='site'`, `parent_id` = account); the primary site *is* the account. linart.club uses **105**, a child site with its own knowledge base, separate from the account site **27** ("LinArt Support AI"). Each site carries its own `AssistantConfig` — name, accent, logo, greeting, tone, `allowed_origins`, booking — so 105 must be configured in the portal on its own; as of 2026-08-16 it still returns platform defaults. The id is not a secret (it ships in the `<script>` tag), so `deploy.sh` and `docker-compose.yml` both fall back to `105`; env still overrides.
- Only `/` and `/p/[slug]` are `force-dynamic`, so they pick the id up at request time. Any statically rendered route bakes the build-time value — irrelevant today (those are `/login`, `/register`, `/dashboard`), but relevant if a public static page is added.
- Verified 2026-08-16: `GET /api/assistant/105/public` returns the tenant config for site 105.
- Consultant sources: <https://git.crm-iot.com/linart-labs/linart-ai-consultant> (local clone: `D:\Code\Ai consultant`). Origin control is `backend/services/widget_guard.py::origin_allowed`, enforced inside the POST handlers (`chat.py`, `conversations.py`, `stt.py`) — **not** at the CORS layer, so a preflight probe proves nothing. An empty `allowed_origins` means "allow everything", which is why site 105 currently answers linart.club. Set it to `linart.club` in the portal so the widget cannot be embedded elsewhere.
- Datenschutz: added §9 "KI-Chat / Online-Beratung" to `DATENSCHUTZ_HTML` in `src/lib/editor/seed.ts` (sections renumbered, Stand → August 2026). `ensureStaticPage` never overwrites an existing page, so the **live** `/p/datenschutz` must be updated by hand in `/admin/editor`.
- No third-country transfer: answers come from a self-hosted open-source LLM (`BASE_MODEL` default `mistralai/Mistral-7B-Instruct-v0.3`, served over an OpenAI-compatible endpoint on own infrastructure), speech-to-text from self-hosted faster-whisper, translation from the same local model. No external AI provider is called.
- Open item (consultant backend, not this repo): chat retention is **not** automated. `POST /api/admin/clients/{id}/purge-logs` only deletes `chat_logs`; the `conversations` / `messages` / `leads` / `appointments` tables have no purge path and no cron (`backend/worker.py` schedules only `refresh_urls_task`). §9 therefore states a criteria-based retention instead of a fixed period — a concrete "90 days" claim requires implementing an automatic purge first.
- App version bumped to 1.21.

### 2026-04-19 (v1.16)

- Added origins with `https://` protocol to `allowedOrigins` in `next.config.ts`.
- App version bumped to 1.16.

### 2026-04-19 (v1.15)

- Expanded `allowedOrigins` in `next.config.ts` to include `www` versions and wildcard subdomains to fix persistent 403 Forbidden errors on media uploads surfacing in production.
- App version bumped to 1.15.

### 2026-04-19 (v1.14)

- Fixed 403 Forbidden error on media uploads by adding `allowedOrigins` to `next.config.ts`.
- App version bumped to 1.14.

### 2026-04-13 (v1.13)

- Added `/p/impressum` and `/p/datenschutz` pages — auto-created on first startup via `ensureStaticPage()` in `seed.ts`.
- Legal texts comply with DDG (not outdated TMG), DSGVO, TDDDG.
- IONOS named as hosting provider with Art. 28 DSGVO AVV note; Steuernummer removed (not mandatory, sensitive).
- Added SSL/TLS section, explicit "no analytics" statement, YouTube embed disclosure, BayLDA complaint authority.
- Impressum footer links added to `public-page.tsx` (always visible, all languages).
- Copyright year updated to 2026 in EN/DE/RU translations.
- Fixed Home Page Structure docs (block order was outdated).
- Added Legal Pages & Compliance section to this manual (per-subdomain obligations table, missing items checklist, key legal facts).
- App version bumped to 1.13.

### 2026-04-13 (v1.12)

- Added 5 new home page sections: IoT server (featured first), Entertainment, CRM-IoT, Private Cloud.
- IoT server (host.linart.club) moved to top — pricing plans + welcome message for first hardware buyers.
- Entertainment section: Minecraft map + community chat grouped together.
- CRM-IoT: B2B rental automation description + "in development" notice + smart lock request CTA.
- Private Cloud: Immich + Nextcloud with Bavaria/Alpine server humor note.
- Translations updated in EN/RU/DE for all new sections.
- App version bumped to 1.12.
- Full deployment to VPS completed via Method C (local build + tar).
- SSH key added to VPS authorized_keys for passwordless deploy from PC.
- Port changed from 8080 to 3456 (8080 occupied by frps on VPS).
- Deployment & Updates section rewritten with full step-by-step instructions.

### 2025-12-28

- Added theme controls in admin (colors, background, font size, radius) and global theme loader.
- Improved editor page selection UX and page id/slug fallback in admin APIs.
- Added editor page picker + missing page id guard for the block editor.
- Added QR Generator portfolio item to default seed with cover asset (`public/assets/qr-generator-cover.svg`).
- Made homepage nav show Dashboard when a user is logged in to avoid re-auth prompts.
- Auto-append QR Generator to the Home portfolio when missing (keeps published in sync if no draft).
- Added Project Highlight block type and auto-inserted QR highlight on Home when missing.
- Hardened editor navigation (fallback to direct link if router push fails).
- Showed app version on the public homepage footer.
- Replaced editor page selector with native dropdown + direct navigation to fix non-clickable list.
- Removed auto QR highlight block; QR now stays only in portfolio to avoid duplicate info.
- Switched editor Open/Edit navigation to use `?open=<pageId>` query fallback.
- Made `/admin/editor` a client wrapper that reads `?open=` (avoids server searchParams quirks).
- Bumped app version to 1.11.
- Added VPS one-liners with current IP and path.
- Added app version constant (`src/lib/app-version.ts`) displayed in admin footer.
- Updated deployment options: prebuilt image + local tar workflow.
- Default port set to 8080; added install script and local test script.

### 2025-12-26

- Added DB-backed page editor with block rendering and revisions.
- Added media library and sanitize pipeline for HTML blocks.
- Added portfolio rows layout and chat block support.
- Added LibreTranslate integration for per-block translation.
- Updated translations (EN/DE/RU) and deployment cleanup options.

*Last Updated: 2026-04-19 (v1.16)*
