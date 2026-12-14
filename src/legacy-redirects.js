// Literal WordPress URLs are built as static redirect pages (meta refresh, noindex + canonical).
// GitHub Pages serves them with and without a trailing slash.
export const exactRedirects = [
  ["/index.php/eoscore", "https://eoscore.eeldev.com"],
  ["/index.php/how-to-report-an-issue", "/help/"],
  ["/how-to-report-an-issue", "/help/"],
  ["/index.php/creating-an-advanced-session", "https://steamcore-pro.eeldev.com/"],
  ["/index.php/docs/foliage-plugin/purchase-plugin", "https://www.unrealengine.com/marketplace/slug/f0cb99ea851a40b682de1debe6c1bc08"],
  ["/index.php/docs/eoscoreweb/example-project", "https://github.com/eeldev-ue4/EOSWeb_Example/releases"],
  ["/index.php/docs/browsercore/purchase-plugin", "https://www.unrealengine.com/marketplace/en-US/product/03f71f841acc49f6a491ddfffac21b81"],
  ["/index.php/docs/eoscoreweb/purchase-plugin", "https://www.unrealengine.com/marketplace/slug/4f4c3c70e1b846f5863390487de82c19"],
  ["/index.php/docs/eoscorevoice/example-project", "https://github.com/eeldev-ue4/EOSVoice_Example/releases"],
  ["/index.php/docs/eoscorevoice/purchase-plugin", "https://www.unrealengine.com/marketplace/slug/3f501fcff7724340b4bba75933974e32"],
  ["/index.php/docs/s3/example-project", "https://github.com/eeldev-ue4/S3_Example/releases"],
  ["/index.php/docs/s3/purchase-plugin", "https://www.unrealengine.com/marketplace/slug/828b50772aed411d8cf54933827b9c6a"],
  ["/index.php/docs/s3/aws-s3-documentation", "https://docs.aws.amazon.com/AmazonS3/latest/API/API_Operations.html"],
  ["/index.php/docs/awscoresqs/example-project", "https://github.com/eeldev-ue4/SQS_Example/releases"],
  ["/index.php/docs/dynamodb/example-project", "https://github.com/eeldev-ue4/DynamoDB_Example/releases"],
  ["/index.php/docs/awscorecognito/purchase-plugin", "https://www.unrealengine.com/marketplace/product/awscore-cognito"],
  ["/index.php/docs/awscorecognito/example-project", "https://github.com/eeldev-ue4/Cognito_Example/releases"],
];

// GitHub Pages serves 404.html for every other old URL; 404.astro tests these
// patterns in order (case-insensitive) and the first match wins.
// Keep specific rules above the generic ones they overlap with
// (steamcore-pro/-web/-plugin before steamcore, docs/* before the docs catch-all).
export const patternRedirects = [
  // Old docs pages -> plugin documentation site
  ["^/index\\.php/docs/steamcore-pro(?:[-/].*)?$", "https://steamcore-pro.eeldev.com/"],
  ["^/index\\.php/docs/steamcore-web(?:[-/].*)?$", "https://steamcoreweb.eeldev.com/"],
  ["^/index\\.php/docs/steamcore.*$", "https://steamcore.eeldev.com/"],
  ["^/index\\.php/docs/eoscore.*$", "https://eoscore.eeldev.com/"],
  ["^/index\\.php/docs/eventdispatcher.*$", "https://eventdispatcher.eeldev.com/"],
  ["^/index\\.php/docs/foliage-plugin.*$", "https://foliageplugin.eeldev.com/"],
  ["^/index\\.php/docs/host-migration.*$", "https://hostmigrationcore.eeldev.com/"],
  ["^/index\\.php/docs/loading-screen.*$", "https://cls.eeldev.com/"],
  ["^/index\\.php/docs/server-admin.*$", "https://serveradmincore.eeldev.com/"],
  ["^/index\\.php/docs/thumbnailer.*$", "https://thumbnailer.eeldev.com/"],
  ["^/index\\.php/docs/(?:aws|gamelift|polly|s3|dynamodb)(?:[-/].*)?$", "https://aws.eeldev.com/"],
  ["^/docs/steamcore.*$", "https://steamcore.eeldev.com/"],

  // Old release/changelog posts -> plugin changelog
  ["^/index\\.php/steamcore-pro.*$", "https://steamcore-pro.eeldev.com/changelog"],
  ["^/index\\.php/steamcore-web.*$", "https://steamcoreweb.eeldev.com/changelog"],
  ["^/index\\.php/steamcore-plugin(?:/.*)?$", "https://steamcore.eeldev.com/"],
  ["^/index\\.php/steamcore.*$", "https://steamcore.eeldev.com/changelog"],
  ["^/index\\.php/eoscore.*$", "https://eoscore.eeldev.com/changelog"],
  ["^/index\\.php/eventdispatcher.*$", "https://eventdispatcher.eeldev.com/changelog"],
  ["^/index\\.php/foliage-plugin.*$", "https://foliageplugin.eeldev.com/changelog"],
  ["^/index\\.php/host-migration.*$", "https://hostmigrationcore.eeldev.com/changelog"],
  ["^/index\\.php/loading-screen.*$", "https://cls.eeldev.com/changelog"],
  ["^/index\\.php/server-admin.*$", "https://serveradmincore.eeldev.com/changelog"],
  ["^/index\\.php/thumbnailer.*$", "https://thumbnailer.eeldev.com/changelog"],
  ["^/index\\.php/aws.*$", "https://aws.eeldev.com/"],
  ["^/index\\.php/(?:gamelift|polly|s3)(?:[-/].*)?$", "https://aws.eeldev.com/"],

  // Site pages
  ["^/index\\.php/how-to-report-an-issue(?:/.*)?$", "/help/"],
  ["^/how-to-report-an-issue(?:/.*)?$", "/help/"],
  ["^/index\\.php/creating-an-advanced-session(?:/.*)?$", "https://steamcore-pro.eeldev.com/"],
  ["^/index\\.php/contact.*$", "/contact/"],
  ["^/index\\.php/docs(?:/.*)?$", "/"],
  ["^/index\\.php/?$", "/"],
];
