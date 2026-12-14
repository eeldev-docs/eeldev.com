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
// (steamcore-pro/-web before steamcore, docs/* before the docs catch-all,
// everything before the final /index.php catch-all).
const AWS = '(?:aws|gamelift|polly|dynamodb|cognito|lambda|cloudwatch|cloudtrail|secrets-?manager|translate|(?:s3|sts|sns|sqs)(?=[-/]|$))';

export const patternRedirects = [
  // Old docs pages -> plugin documentation site
  ["^/index\\.php/docs/steamcore-pro(?:[-/].*)?$", "https://steamcore-pro.eeldev.com/"],
  ["^/index\\.php/docs/steamcore-?web.*$", "https://steamcoreweb.eeldev.com/"],
  ["^/index\\.php/docs/steamcore.*$", "https://steamcore.eeldev.com/"],
  ["^/index\\.php/docs/eoscore-lite.*$", "https://eoscore-lite.eeldev.com/"],
  ["^/index\\.php/docs/eoscore.*$", "https://eoscore.eeldev.com/"],
  ["^/index\\.php/docs/eventdispatcher.*$", "https://eventdispatcher.eeldev.com/"],
  ["^/index\\.php/docs/foliage-?plugin.*$", "https://foliageplugin.eeldev.com/"],
  ["^/index\\.php/docs/host-migration.*$", "https://hostmigrationcore.eeldev.com/"],
  ["^/index\\.php/docs/loading-screen.*$", "https://cls.eeldev.com/"],
  ["^/index\\.php/docs/server-admin.*$", "https://serveradmincore.eeldev.com/"],
  ["^/index\\.php/docs/thumbnailer.*$", "https://thumbnailer.eeldev.com/"],
  ["^/index\\.php/docs/blueprintcore.*$", "https://blueprintcore.eeldev.com/"],
  ["^/index\\.php/docs/" + AWS + ".*$", "https://aws.eeldev.com/"],
  ["^/docs/steamcore.*$", "https://steamcore.eeldev.com/"],

  // Old WordPress category archives -> plugin changelog
  ["^/index\\.php/category/unreal-engine/amazon-web-services(?:/.*)?$", "https://aws.eeldev.com/"],
  ["^/index\\.php/category/unreal-engine/steamcore(?:/.*)?$", "https://steamcore.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/eoscore.*$", "https://eoscore.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/eventdispatcher(?:/.*)?$", "https://eventdispatcher.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/loading-screen(?:/.*)?$", "https://cls.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/(?:interactive-foliage|foliage-plugin)(?:/.*)?$", "https://foliageplugin.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/thumbnailer(?:/.*)?$", "https://thumbnailer.eeldev.com/changelog"],
  ["^/index\\.php/category/unreal-engine/blueprintcore(?:/.*)?$", "https://blueprintcore.eeldev.com/"],

  // Old guide posts -> plugin documentation site
  ["^/index\\.php/eoscore-(?:commandline|inviting|online).*$", "https://eoscore.eeldev.com/"],
  ["^/index\\.php/steamcore-(?:microtransactions|dedicated-server).*$", "https://steamcore.eeldev.com/"],
  ["^/index\\.php/(?:adding-new-resources-to-the-foliage-system|integrating-the-foliage-system).*$", "https://foliageplugin.eeldev.com/"],
  ["^/index\\.php/create-transparent-actor-thumbnails.*$", "https://thumbnailer.eeldev.com/"],
  ["^/index\\.php/edit-blueprint-ustructs.*$", "https://blueprintcore.eeldev.com/"],

  // Old release/changelog posts -> plugin changelog
  ["^/index\\.php/steamcore-pro.*$", "https://steamcore-pro.eeldev.com/changelog"],
  ["^/index\\.php/steamcore-?web.*$", "https://steamcoreweb.eeldev.com/changelog"],
  ["^/index\\.php/steamcore-plugin(?:/.*)?$", "https://steamcore.eeldev.com/"],
  ["^/index\\.php/(?:preview-)?steamcore.*$", "https://steamcore.eeldev.com/changelog"],
  ["^/index\\.php/eoscore-lite.*$", "https://eoscore-lite.eeldev.com/"],
  ["^/index\\.php/eoscore.*$", "https://eoscore.eeldev.com/changelog"],
  ["^/index\\.php/eventdispatcher.*$", "https://eventdispatcher.eeldev.com/changelog"],
  ["^/index\\.php/foliage-?plugin.*$", "https://foliageplugin.eeldev.com/changelog"],
  ["^/index\\.php/host-migration.*$", "https://hostmigrationcore.eeldev.com/changelog"],
  ["^/index\\.php/(?:common-)?loading-screen.*$", "https://cls.eeldev.com/changelog"],
  ["^/index\\.php/server-admin.*$", "https://serveradmincore.eeldev.com/changelog"],
  ["^/index\\.php/thumbnailer.*$", "https://thumbnailer.eeldev.com/changelog"],
  ["^/index\\.php/blueprintcore.*$", "https://blueprintcore.eeldev.com/"],
  ["^/index\\.php/(?:creating-a-cloudwatch-user|" + AWS + ").*$", "https://aws.eeldev.com/"],

  // Site pages
  ["^/index\\.php/how-to-report-an-issue(?:/.*)?$", "/help/"],
  ["^/how-to-report-an-issue(?:/.*)?$", "/help/"],
  ["^/index\\.php/creating-an-advanced-session(?:/.*)?$", "https://steamcore-pro.eeldev.com/"],
  ["^/index\\.php/contact.*$", "/contact/"],
  ["^/steamcore/?$", "https://steamcore.eeldev.com/"],
  ["^/documentation/?$", "/#catalog"],
  ["^/page/\\d+/?$", "/"],

  // Everything else from the old WordPress site (discontinued plugins, game
  // templates, archives, paging) -> start page
  ["^/index\\.php(?:/.*)?$", "/"],
];
