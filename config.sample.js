// Copy to config.js and fill in the values for your own deployment.
// Never commit config.js: it contains a SAS token with write permission.
window.APP_CONFIG = {
  web: "https://<storage-account>.z1.web.core.windows.net/",
  blob: "https://<storage-account>.blob.core.windows.net",
  sas: "<account-sas-token-without-leading-question-mark>",
  translate: "<la-translate-manual-trigger-callback-url>",
  raa: "<la-raa-manual-trigger-callback-url>",
  cia: "<la-cia-manual-trigger-callback-url>",
  ria: "<la-ria-manual-trigger-callback-url>",
  uia: "<la-uia-manual-trigger-callback-url>",
  dia: "<la-dia-manual-trigger-callback-url>",
  stats: "https://<function-app>.azurewebsites.net/api/stats"
};