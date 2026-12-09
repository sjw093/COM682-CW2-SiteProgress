# COM682 CW2 video script

Target 4:00. Hard limit 5:00. Camera on. For each shot: open the link, do one action, say one line.

| Time | Link | Action | Line |
| --- | --- | --- | --- |
| 0:00-0:20 | https://stsiteprogj5cw2.z1.web.core.windows.net/ | Face the camera, app visible behind you | "Hi, I'm Junwei Shi, B01089300, and this is SiteProgress, my COM682 CW2 construction photo log on Blob Storage, Azure SQL and Logic Apps." |
| 0:20-0:45 | https://github.com/sjw093/COM682-CW2-SiteProgress/blob/main/README.md | Scroll to the CW1 recap table | "CW1 proposed a browser, a hosted front end, Logic Apps endpoints, Blob for photos and SQL for metadata; I kept that shape and built five tables: AppUser, Project, ProjectAccess, Site and Photo." |
| 0:45-1:10 | https://portal.azure.com/#@ulster.ac.uk/resource/subscriptions/81aef11c-3f30-4761-8add-4f83abfb73fe/resourceGroups/rg-com682-cw2/overview | Point at the resource list | "Everything is in one Sweden Central resource group: one storage account with `$web` and `photos`, one SQL database, five CRUD Logic Apps, `la-translate` and an F0 Translator resource." |
| 1:10-1:50 | https://stsiteprogj5cw2.z1.web.core.windows.net/ | Press Upload with a JPEG already chosen and a caption typed | "The file is already chosen, so I add a caption and press Upload; the browser puts the JPEG in Blob with an account SAS, `la-cia` inserts the metadata row, and `la-raa` reloads the gallery." |
| 1:50-2:10 | https://stsiteprogj5cw2.z1.web.core.windows.net/ | Click Edit, change the caption, press Save | "Edit sends the photo id and the new caption to `la-uia`, and the card updates without touching the blob." |
| 2:10-2:30 | https://stsiteprogj5cw2.z1.web.core.windows.net/ | Click Delete on one old test card | "Delete calls `la-dia` for the row and then removes the blob, while `la-ria` handles single reads, so all five CRUD operations are separate Logic Apps." |
| 2:30-3:00 | https://stsiteprogj5cw2.z1.web.core.windows.net/ | Click Translate on a card | "Translate calls `la-translate`, which sends the caption to Azure Translator and returns French; I show it on the card and leave the original text in SQL because the record should keep the engineer's wording." |
| 3:00-3:30 | https://github.com/sjw093/COM682-CW2-SiteProgress/actions | Open the latest green run | "Every push runs the GitHub Actions workflow; it checks the static files, uploads `index.html` to `$web` when the storage secret is set, and smoke-tests the live URL, and this run passed." |
| 3:30-4:00 | https://github.com/sjw093/COM682-CW2-SiteProgress/blob/main/README.md | Scroll to the deviations section | "Three deviations from CW1: a static website instead of App Service, a direct SAS upload instead of a Function proxy, and GitHub Actions instead of Azure DevOps; I tried the Function route, but deployment hung and the endpoint returned 404, so I dropped it, and Translator is the advanced feature; the SAS sits in `config.js`, which is a student-scope compromise." |

## Open these before recording

1. Site: https://stsiteprogj5cw2.z1.web.core.windows.net/
2. Resource group: https://portal.azure.com/#@ulster.ac.uk/resource/subscriptions/81aef11c-3f30-4761-8add-4f83abfb73fe/resourceGroups/rg-com682-cw2/overview
3. README: https://github.com/sjw093/COM682-CW2-SiteProgress/blob/main/README.md
4. Actions: https://github.com/sjw093/COM682-CW2-SiteProgress/actions
5. One unused JPEG ready in the upload control, caption typed.
6. Camera on, microphone tested, notifications off. Start the timer before the first line.

## If something fails

- Upload returns 403: say the SAS expired, show the existing Demo photo card, and move on.
- Translate is slow: say Logic Apps Consumption can cold-start, show the French text already on the card.
- Actions is orange: refresh once, then open the latest completed green run.

## Do not claim

- Translation is not saved to SQL; it is returned and displayed only.
- The SAS is an account SAS with write and delete permission, not a production-scoped token.
- The Function App is not part of the solution; it was abandoned.
- The pipeline is GitHub Actions, not Azure DevOps.
