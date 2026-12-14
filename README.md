# COM682 CW2: SiteProgress

SiteProgress is a construction progress photo log I built for COM682 Cloud Native Development. A site engineer uploads a photo, adds a caption, and the app stores the image in Azure Blob Storage and the details in Azure SQL. The gallery lists every photo, and captions can be edited, deleted, or translated into French.

Live demo: https://stsiteprogj5cw2.z1.web.core.windows.net/

## What it does

- Upload a JPEG or PNG with a site ID, uploader ID, caption, and capture time.
- List every photo with a thumbnail, caption, site, and capture time.
- Edit a caption in place and save it to SQL.
- Delete a photo record and its blob.
- Translate an English caption into French with Azure Translator.

## Architecture

Browser -> static website in Blob `$web` -> Logic Apps HTTP triggers -> Azure SQL (`sitedb`) for metadata and Blob `photos` for images. A sixth Logic App, `la-translate`, calls Azure Translator and returns the French caption.

The browser talks to Logic Apps directly. There is no application server.

## Azure resources (rg-com682-cw2)

| Resource | Name | Purpose |
| --- | --- | --- |
| Storage account | `stsiteprogj5cw2` | `$web` static site and `photos` blobs |
| Azure SQL | `sql-siteprog-j5` / `sitedb` | AppUser, Project, ProjectAccess, Site, Photo |
| Logic Apps | `la-raa`, `la-cia`, `la-ria`, `la-uia`, `la-dia` | CRUD over Azure SQL |
| Logic App | `la-translate` | Translator advanced feature |
| Translator | `translator-siteprog-j5` | Text translation, F0 |
| Function App | `func-siteprog-j5node` | Node 22 HTTP endpoint `/api/stats` for photo counts |

## REST endpoints

| Operation | Logic App | Method | Body |
| --- | --- | --- | --- |
| Read all photos | `la-raa` | POST | `{}` |
| Create photo metadata | `la-cia` | POST | `{ siteId, uploadedBy, blobPath, caption, capturedAt, contentType, sizeBytes }` |
| Read one photo | `la-ria` | POST | `{ id }` |
| Update caption | `la-uia` | PATCH | `{ id, caption, capturedAt }` |
| Delete photo | `la-dia` | DELETE | `{ id }` |
| Translate caption | `la-translate` | POST | `{ text, to }` |
| Photo statistics | `func-siteprog-j5node` | GET | none (`/api/stats`) |

`la-raa` returns `{"ResultSets":{"Table1":[...]}}`. `la-cia` returns the new `PhotoID`. `la-dia` returns 204. `la-translate` returns the translated string. `GET /api/stats` returns `{"total":4,"latestCaption":"...","latestAt":"..."}` by calling `la-raa` server-side; the endpoint is anonymous because it only exposes aggregate counts.

The five CRUD Logic Apps are called through their manual trigger callback URLs. Those URLs are stored in `config.js`, which is git-ignored.

## Repository layout

```
index.html                 single-page front end
config.sample.js           template for config.js
function-node/             Azure Function source for /api/stats
.github/workflows/deploy.yml
README.md
```

## Run it locally

1. Copy `config.sample.js` to `config.js`.
2. Fill in the storage web endpoint, blob endpoint, SAS token, and the six Logic App callback URLs.
3. Open `index.html` in a browser, or upload it to the `$web` container.

The SAS needs read, write, and delete permission on the storage account. The current token expires on 2027-02-06.

## CI/CD

`.github/workflows/deploy.yml` runs on every push to `main`:

1. Checks that `index.html` exists and contains the app name.
2. Uploads `index.html` to `$web` when the `AZURE_STORAGE_CONNECTION_STRING` secret is set.
3. Smoke-tests the live URL.

Without the secret, the workflow still validates the files and runs the smoke test. The latest green run is shown in the Actions tab.

## Testing

I tested the running app and every endpoint:

- Browser upload to Blob returned 201, then `la-cia` inserted the row and returned 201.
- `la-raa` returned 200 with the photo list.
- `la-ria` returned 200 for one photo.
- `la-uia` returned 200 and changed the caption.
- `la-dia` returned 204.
- `la-translate` returned `Test de progression` for `Progress photo test`.
- `GET /api/stats` returned 200 with `{"total":4,"latestCaption":"Final upload testFinal upload test",...}`; the site shows the same count above the gallery.

The screenshots in the submission show the upload, the gallery, and the translated caption.

## Known limits

- The account SAS is embedded in `config.js` and grants write and delete permission on the storage account. In production I would issue short-lived scoped SAS tokens or move uploads behind a server.
- There is no sign-in. `UploadedBy` is typed by hand.
- The app runs in one region. A failed `la-cia` call after a successful Blob PUT leaves an orphan blob.
- Delete calls `la-dia` first, then deletes the blob. If the blob delete fails, the row is already gone.
- Logic Apps Consumption can cold-start, so the first request after a quiet period is slower.
- The SQL database is Basic tier, with no geo-redundancy.
- Images are served at their original size. There are no generated thumbnails.
- Translation is display-only. The original caption stays in SQL.

## Deviations from CW1

- Static website in Blob instead of App Service.
- Direct browser-to-Blob upload with an account SAS instead of a Function proxy. The Function App is used for the read-only statistics endpoint instead.
- Azure DevOps Pipelines connected to GitHub instead of the manual deployment assumed in CW1.
- Azure Translator and the Azure Function statistics endpoint are the two advanced features. QnA was abandoned because the student subscription could not provision a QnA-enabled Language resource.

## Video

The walkthrough is under five minutes.
