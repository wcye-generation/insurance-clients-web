# Insurance Client Manager — Azure wrapper

A static page, hosted on Azure Static Web Apps, that embeds the Insurance Client Manager
(Google Apps Script + Google Sheet) on your own domain. Same setup as the WCYE sign-in and snacks apps.

- `/` → client manager
- `/?page=reports` → reporting dashboard

All data, the PIN check and file storage stay in Google (Sheet, Drive, Gmail). This repo only
holds the wrapper page; there are no secrets in it.

## Files

| File | Purpose |
|---|---|
| `index.html` / `app.js` | Full-screen iframe of the Apps Script web app (`APP_URL` in `app.js`) |
| `staticwebapp.config.json` | Security headers (CSP allows only Google frames), no search indexing |
| `.github/workflows/azure-static-web-apps.yml` | Deploys on every push to `main` |

## One-time setup

1. **Repo** — push these files to a new GitHub repo (branch `main`).
2. **Static Web App** — Azure portal → Create → Static Web App → Free plan.
   Deployment source *Other*, then copy the **deployment token** (Manage deployment token).
3. **Secret** — GitHub repo → Settings → Secrets and variables → Actions →
   `AZURE_STATIC_WEB_APPS_API_TOKEN` = the token. Push or run the workflow.
4. **Custom domain** — Static Web App → Custom domains → Add, then create the CNAME
   (subdomain) → `<name>.azurestaticapps.net` in your DNS zone and validate.
5. **Apps Script** — Project Settings → Script Properties → add
   `PUBLIC_URL` = `https://<your custom domain>` so the Clients ⇄ Reports buttons stay inside the wrapper.

## Updating the app

Code changes happen in Apps Script. Publish them with **Deploy → Manage deployments → Edit →
New version** so the `/exec` URL stays the same — no change to this repo needed.
