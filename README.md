# COM682 CW2 - SiteProgress

SiteProgress is a construction progress photo log built for COM682 Cloud Native Development CW2. It implements the CW1 design with Azure Blob Storage, Azure SQL and Azure Logic Apps, and adds an Azure Translator advanced feature.

## Live demo

https://stsiteprogj5cw2.z1.web.core.windows.net/

## Architecture

Browser -> static website in Blob `$web` -> Logic Apps HTTP triggers -> Azure SQL (`sitedb`) for metadata + Blob `photos` for images. A sixth Logic App, `la-translate`, calls Azure Translator and returns the translated caption.

## Resources (rg-com682-cw2)

| Resource | Name | Purpose |
| --- | --- | --- |
| Storage account | `stsiteprogj5cw2` | `$web` static site + `photos` blobs |
| Azure SQL | `sql-siteprog-j5` / `sitedb` | AppUser, Project, ProjectAccess, Site, Photo |
| Logic Apps | `la-raa`, `la-cia`, `la-ria`, `la-uia`, `la-dia` | CRUD over Azure SQL |
| Logic App | `la-translate` | Translator advanced feature |
| Translator | `translator-siteprog-j5` | Text translation, F0 |

## REST endpoints

| Operation | Logic App | Method |
| --- | --- | --- |
| Read all photos | `la-raa` | POST |
| Create photo metadata | `la-cia` | POST |
| Read one photo | `la-ria` | POST |
| Update caption | `la-uia` | PATCH |
| Delete photo | `la-dia` | POST |
| Translate caption | `la-translate` | POST |

The five CRUD Logic Apps are consumed by the front end through their manual trigger callback URLs. `la-translate` accepts `{ "text": "...", "to": "fr" }` and returns `{ "translation": "..." }`.

## Front end

`index.html` is a single-page app. It PUTs the selected JPEG/PNG directly to Blob Storage using an account SAS, then calls `la-cia` to save the metadata. The gallery renders thumbnails from Blob, supports caption editing through `la-uia`, deletion through `la-dia`, and caption translation through `la-translate`.

Copy `config.sample.js` to `config.js` and fill in your own endpoints and SAS token before deploying. `config.js` is git-ignored because the SAS grants write access.

## CI/CD

`.github/workflows/deploy.yml` runs on every push to `main`:

1. Checks the static site files.
2. Uploads `index.html` to the `$web` container with `az storage blob upload`.
3. Runs a smoke test against the public site URL.

Add a repository secret named `AZURE_STORAGE_CONNECTION_STRING` with the storage account connection string. The workflow uses it only for the upload step, so no credentials are stored in this repository.

## Video walkthrough

The five-minute video shows the live site, the Azure resources, the five CRUD endpoints, direct Blob upload, the Translator feature, and the GitHub Actions pipeline.