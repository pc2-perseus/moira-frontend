# Moira frontend

React + TypeScript SPA using React Router, Tailwind CSS, TanStack Query, Axios, and Hey API.

Set `VITE_API_URL` in `.env` to the Moira API URL. The example environment file uses the local backend.

## Get started

Requires Node.js and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Set `VITE_API_URL` in `.env` to use a different API URL. `API_URL` can be injected
at container startup by setting the `API_URL` environment variable, which overrides `VITE_API_URL`.
The backend must set `FRONTEND_URL` to this frontend's URL so its login callback returns here and allows
credentialed API requests from this origin.

## Commands

| Task                           | Command                |
| ------------------------------ | ---------------------- |
| Start dev server               | `npm run dev`          |
| Generate OpenAPI types and SDK | `npm run api:generate` |
| Check TypeScript               | `npm run typecheck`    |
| Check ESLint and Prettier      | `npm run lint`         |
| Run tests                      | `npm test`             |
| Build the SPA                  | `npm run build`        |

OpenAPI types and an SDK are generated from the backend contract. Never put secrets in `VITE_` variables; they are
exposed to the browser.

API generation reads `/openapi.json` from `VITE_API_URL` in the environment or `.env`.
The generated client reads its configuration from `app/lib/config.ts` and does not embed a backend address.
To generate from an exported schema file, use `npm run api:generate -- --input /path/to/openapi.json`.

## Deployment

The Ansible playbook updates the existing development service on `dev.mirach.pc2.uni-paderborn.de`.
Every deployment stops `container-moira-frontend-dev.service`, pulls
`registry.git.uni-paderborn.de/pc2/services/moira/moira-frontend:development`, and starts the service again.
This also happens when the image has not changed. Wait for the GitLab container build to finish before deploying.

Prerequisites:

- Install `ansible-core` locally, including the `ansible-playbook` and `ansible-inventory` commands.
  With uv installed, run:

  ```bash
  uv tool install ansible-core
  ```

  This installs Ansible in an isolated Python environment and exposes its commands on your PATH.
  If the commands are unavailable afterward, run `uv tool update-shell` and restart your shell.

- Your own account must have SSH access to the host and sudo permission to run commands as `svc-moira`.
  Sudo must allow execution without a TTY for Ansible's SSH pipelining.
- The host must have a Python version supported by your Ansible installation and `/usr/bin/podman` installed.
- The service must already be installed in `svc-moira`'s systemd user manager. Its user manager and D-Bus
  must be running, including between logins (normally configured by an administrator using lingering).
- Podman must already be authenticated to `registry.git.uni-paderborn.de` as `svc-moira` when authentication
  is required. The playbook uses that account's existing credentials and rootless image storage.

Run from this repository's root using your own SSH username:

```bash
ssh-add
ansible-playbook -i ansible/inventory.yml ansible/deploy.yml -u YOUR_USERNAME
```

You can omit `-u` when your SSH configuration already selects the correct user. Add `--ask-become-pass`
if sudo requires your password. Keep credentials out of the inventory and command-line variables.

The host, service account, service name, and image are configured in `ansible/inventory.yml`.
The image must match the reference in the existing unit. The playbook preserves its port `9401:80`,
`API_URL`, and other settings; installing or changing the unit is a separate administration task.

The service stays stopped if pulling fails. A stop failure prevents pulling, and any startup failure
fails the deployment. After resolving a pull failure, rerun the playbook to pull and start the service.
To inspect status and logs manually:

```bash
ssh YOUR_USERNAME@dev.mirach.pc2.uni-paderborn.de
sudo -iu svc-moira
systemctl --user status container-moira-frontend-dev.service
journalctl --user -u container-moira-frontend-dev.service -n 100 --no-pager
```

Validate the inventory and playbook locally, then check remote prerequisites without deploying:

```bash
ansible-inventory -i ansible/inventory.yml --graph
ansible-playbook -i ansible/inventory.yml ansible/deploy.yml --syntax-check
ansible-playbook -i ansible/inventory.yml ansible/deploy.yml -u YOUR_USERNAME --check
```

Check mode only runs read-only prerequisite checks; it skips stopping, pulling, starting, and the
post-start check. A successful check does not verify that a subsequent registry pull will succeed.

## Workspace

The workspace loads flat NBS metadata from `/nbs` as `{"nbs": [...]}`.
For each accessible NBS, `useHierarchy` fetches `/org-unit`, `/research-unit`, and
`/betreiberstandorte` in parallel with the `nbs_id` query parameter. These return
`{"org-units": [...]}`, `{"research-units": [...]}`, and `{"betreiberstandorte": [...]}`.
Unit records include `nbs_id` and `parent_id`; organization parents may be null,
while research parents are required. The hook builds the display hierarchy locally.
Client display types extend the generated flat types with child arrays, without
copying API field definitions or introducing runtime model classes.
The session hook unwraps `{"user": {...}}` from `/security/me`.
API-key clients use flat `/admin/nbs`, `/admin/org-unit`, and `/admin/research-unit`
responses. Login and logout remain browser redirects. Deploy frontend and backend
together when changing this contract; no database migration is required.

The home route renders the workspace from `app/features/workspace/`. The sidebar tree lists all NBS covered by
the user's staff entitlements as selectable roots, with their organization and research units underneath.
The first NBS is initially selected and its overview is shown. Clicking a site opens its overview and providers;
clicking a unit opens its details. Branches start expanded, and selection preserves the filter and expansion state.
On mobile, selecting a site or unit closes the drawer; expanding a branch leaves it open.
Selection, filtering, and expansion stay in React state and reset on refresh, without URL or browser-storage persistence.

One aggregate query loads all accessible sites and their scoped resource lists so
filtering works across every site. The hook sorts names case-insensitively, breaking
ties by ID. It roots cyclic, orphaned, and cross-NBS organization parent chains without
duplicating or losing records. Invalid research-parent references surface as loading errors.
The tree stays pending until every list completes; failures use one error/retry state,
and retry reloads the complete workspace. Providers are attached to their NBS locally
from the separate response, which the backend already filters by that NBS's staff grants.
The account menu and logout action remain in the sidebar footer.
The sidebar shows skeleton rows while the complete hierarchy loads.
Site, organization, and research details share their heading and overview, with kind-specific sections.
Each details page also includes the same static Paderborn resource usage example; those figures are placeholders
and do not request or modify backend data.
`/security/me` now exposes `nbs_access`, a mapping of entitlement NBS codes to their provider-code grants. Existing
single-NBS sessions require signing in again. The backend's `staff-multi` mock user can exercise NBS switching.
