# amanozyaku-site

GitHub Pages for the Amanozyaku Android app.

- `/` — app overview
- `/privacy/` — privacy policy (the URL registered in Play Console)
- `/notes/` — orbital mechanics notes

`notes/` is a copy; edit the source in the app repo (`docs/orbit-mechanics/`), not here.
The [Sync notes](.github/workflows/sync-notes.yml) workflow copies the source from the app repo's `main` and publishes it every day.
To publish right away, choose "Run workflow" on the Actions page. To preview locally, run `./sync-notes.sh [path-to-source]`.
See `docs/orbit-mechanics/README.md` in the app repo for the full update checklist.
The privacy policy's source is `docs/privacy-policy.md` in the app repo; keep both in sync.

## Setup for the workflow

The app repo is private, so the workflow reads it with a read-only deploy key.

1. `ssh-keygen -t ed25519 -N '' -C amanozyaku-site -f key`
2. App repo → Settings → Deploy keys: add `key.pub`, leaving "Allow write access" off.
3. This repo → Settings → Secrets and variables → Actions: add the contents of `key` as `APP_REPO_DEPLOY_KEY`.
4. Delete both files.

GitHub disables the schedule after 60 days without activity in this repo. If that happens, re-enable the workflow on the Actions page.
