// Prints the site's built-in content as JSON, for cms/seed.php. Run: node cms/export-content.mjs > out.json
import * as about from "../content/about.ts";
import * as events from "../content/events.ts";
import * as site from "../content/site.ts";
import * as work from "../content/what-we-do.ts";
import * as privacy from "../content/privacy.ts";
console.log(JSON.stringify({ about, events, site, work, privacy }, null, 2));
