// Prints the website's built-in content as JSON: the starter content bundled into the WordPress plugin.
// Run: node cms/export-content.mjs > out.json   (cms/build-plugin.sh does this for you)
import { registerHooks } from "node:module";

// content/ files import each other without the .ts extension; let Node find them.
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (error) {
      if (specifier.startsWith(".")) return next(`${specifier}.ts`, context);
      throw error;
    }
  },
});

const about = await import("../content/about.ts");
const events = await import("../content/events.ts");
const site = await import("../content/site.ts");
const work = await import("../content/what-we-do.ts");
const privacy = await import("../content/privacy.ts");
const { FALLBACK_HOME: h, FALLBACK_SITE, FALLBACK_ABOUT } = await import("../content/defaults.ts");
const { HOME_SECTIONS: homeSections } = await import("../content/home-sections.ts");
const { PAGE_SECTIONS: pageSections } = await import("../content/page-sections.ts");
const { FALLBACK_POSTS: posts } = await import("../content/posts.ts");

// Homepage fields, named as in the plugin's schema.
const home = {
  hero_title: h.hero.title,
  hero_accent: h.hero.accent,
  hero_text: h.hero.text,
  hero_primary_label: h.hero.primary,
  hero_secondary_label: h.hero.secondary,
  who_title: h.who.title,
  who_accent: h.who.accent,
  who_heading: h.who.heading,
  who_text: h.who.text,
  closing_title: h.closing.title,
  closing_accent: h.closing.accent,
  closing_title_end: h.closing.titleEnd,
  closing_text: h.closing.text,
};

// Values the site shows that live in defaults.ts rather than the content/ files.
const defaults = {
  footer_about: FALLBACK_SITE.footerAbout,
  copyright: FALLBACK_SITE.copyright,
  intro_title: FALLBACK_ABOUT.intro.title,
  intro_accent: FALLBACK_ABOUT.intro.accent,
};

console.log(JSON.stringify({ about, events, site, work, privacy, home, defaults, homeSections, pageSections, posts }, null, 2));
