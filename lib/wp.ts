import { cacheLife, cacheTag } from "next/cache";
import type { CategoryIconName } from "@/components/icons/services";
import {
  FALLBACK_ABOUT,
  FALLBACK_HOME,
  FALLBACK_SITE,
  FALLBACK_THEMES,
  type AboutContent,
  type HomeContent,
  type Post,
  type PrivacyContent,
  type SiteSettings,
  type WorkTheme,
} from "@/content/defaults";
import { FALLBACK_POSTS } from "@/content/posts";
import { EVENTS, type FutureEvent } from "@/content/events";
import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from "@/content/privacy";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";
import { PAGE_SECTIONS, type PageKey, type PageSections } from "@/content/page-sections";
import { mergeContent } from "@/lib/merge-content";

export type { AboutContent, HomeContent, Post, PrivacyContent, SiteSettings, WorkTheme };

/**
 * Content from the local WordPress (see cms/). Every getter falls back to the built-in content in content/
 * when WORDPRESS_URL is unset or WordPress does not answer, so the site always renders.
 *
 * Results are cached under the "wp" tag. WordPress calls /api/revalidate on every save, which refreshes them.
 */

const WP = process.env.WORDPRESS_URL?.replace(/\/$/, "");
export const WP_TAG = "wp";

/* ------------------------------------------------------------------ helpers */

type Acf = Record<string, unknown>;
type WpItem = {
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt?: { rendered: string; protected?: boolean };
  content?: { rendered: string; protected?: boolean };
  acf?: Acf;
  _embedded?: { "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[] };
};

async function wpGet<T>(path: string): Promise<T | null> {
  if (!WP) return null;
  try {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${WP}/wp-json/wp/v2/${path}${sep}acf_format=standard`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function wpPageFields(slug: string): Promise<Acf | null> {
  const pages = await wpGet<WpItem[]>(`pages?slug=${slug}&_fields=acf`);
  return pages?.[0]?.acf ?? null;
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
};
/** WordPress returns titles and excerpts with HTML entities; turn them back into text. */
export function decode(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .trim();
}

const str = (acf: Acf, key: string, fallback: string) => {
  const v = acf[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
};
const lines = (acf: Acf, key: string, fallback: string[]) => {
  const v = str(acf, key, "");
  return v
    ? v
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
    : fallback;
};
const paras = (text: string) =>
  text
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
/** "20261024" or "2026-10-24T…" → "24 October 2026" */
function formatDate(value: string) {
  const iso = /^\d{8}$/.test(value)
    ? `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`
    : value.slice(0, 10);
  return { iso, label: DATE_FORMAT.format(new Date(`${iso}T00:00:00Z`)) };
}

function featured(item: WpItem) {
  const m = item._embedded?.["wp:featuredmedia"]?.[0];
  return m?.source_url ? { src: m.source_url, alt: m.alt_text ?? "" } : null;
}

/* ------------------------------------------------------------------ getters */

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const acf = await wpPageFields("site-settings");
  if (!acf) return FALLBACK_SITE;
  const f = FALLBACK_SITE.contact;
  const website = str(acf, "website", f.website.href);
  const social = (["linkedin", "x", "facebook", "instagram", "youtube"] as const)
    .map((icon) => ({
      icon,
      href: str(acf, icon, ""),
      label: { linkedin: "LinkedIn", x: "X", facebook: "Facebook", instagram: "Instagram", youtube: "YouTube" }[icon],
    }))
    .filter((s) => s.href);
  return {
    contact: {
      email: str(acf, "email", f.email),
      website: { href: website, label: website.replace(/^https?:\/\//, "").replace(/\/$/, "") },
      phones: str(acf, "phone", "")
        ? [{ country: str(acf, "phone_country", "UK"), number: str(acf, "phone", "") }]
        : f.phones,
      address: str(acf, "address", f.address).replace(/\s*\r?\n\s*/g, ", "),
    },
    social,
    footerAbout: str(acf, "footer_about", FALLBACK_SITE.footerAbout),
    copyright: str(acf, "copyright", FALLBACK_SITE.copyright),
  };
}

export async function getHome(): Promise<HomeContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const acf = await wpPageFields("home");
  if (!acf) return FALLBACK_HOME;
  const { hero, who, closing } = FALLBACK_HOME;
  return {
    hero: {
      title: str(acf, "hero_title", hero.title),
      accent: str(acf, "hero_accent", hero.accent),
      text: str(acf, "hero_text", hero.text),
      primary: str(acf, "hero_primary_label", hero.primary),
      secondary: str(acf, "hero_secondary_label", hero.secondary),
    },
    who: {
      title: str(acf, "who_title", who.title),
      accent: str(acf, "who_accent", who.accent),
      heading: str(acf, "who_heading", who.heading),
      text: str(acf, "who_text", who.text),
    },
    closing: {
      title: str(acf, "closing_title", closing.title),
      accent: str(acf, "closing_accent", closing.accent),
      titleEnd: str(acf, "closing_title_end", closing.titleEnd),
      text: str(acf, "closing_text", closing.text),
    },
  };
}

/**
 * Every homepage section, editable in WordPress under FutureARCH → Homepage.
 * The built-in content (content/home-sections.ts) with the editor's changes laid over it.
 */
export async function getHomeSections(): Promise<HomeSections> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  if (!WP) return HOME_SECTIONS;
  return mergeContent(HOME_SECTIONS, await wpHomeSections());
}

/**
 * One inner page's sections, editable in WordPress under FutureARCH → Other pages.
 * The built-in content in content/page-sections.ts, with WordPress edits laid over it.
 */
export async function getPageSections<K extends PageKey>(page: K): Promise<PageSections[K]> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  if (!WP) return PAGE_SECTIONS[page];
  let edits: unknown = null;
  try {
    const res = await fetch(`${WP}/wp-json/futurearch/v1/page-sections/${page}`, { signal: AbortSignal.timeout(5000) });
    edits = res.ok ? await res.json() : null;
  } catch {
    edits = null;
  }
  return mergeContent(PAGE_SECTIONS[page], edits);
}

async function wpHomeSections(): Promise<unknown> {
  try {
    const res = await fetch(`${WP}/wp-json/futurearch/v1/home-sections`, { signal: AbortSignal.timeout(5000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function getAbout(): Promise<AboutContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const acf = await wpPageFields("about");
  if (!acf) return FALLBACK_ABOUT;
  const F = FALLBACK_ABOUT;
  return {
    intro: {
      title: str(acf, "intro_title", F.intro.title),
      accent: str(acf, "intro_accent", F.intro.accent),
      intro: str(acf, "intro", F.intro.intro),
      profile: str(acf, "profile", F.intro.profile),
      portrait: str(acf, "portrait", F.intro.portrait),
      name: str(acf, "founder_name", F.intro.name),
      role: str(acf, "founder_role", F.intro.role),
    },
    vision: {
      lead: str(acf, "vision_lead", F.vision.lead),
      sections: F.vision.sections.map((s, i) => ({
        title: str(acf, `vision_${i + 1}_title`, s.title),
        paras: paras(str(acf, `vision_${i + 1}_text`, s.paras.join("\n\n"))),
      })),
    },
    mission: F.mission.map((m, i) => ({
      title: str(acf, `mission_${i + 1}_title`, m.title),
      text: str(acf, `mission_${i + 1}_text`, m.text),
    })),
    founder: {
      credentials: str(acf, "credentials", F.founder.credentials),
      qualifications: {
        items: lines(acf, "qualifications", F.founder.qualifications.items),
        note: str(acf, "qualifications_note", ""),
      },
      experience: str(acf, "experience", F.founder.experience),
      policy: str(acf, "policy", F.founder.policy),
      research: {
        intro: str(acf, "research_intro", F.founder.research.intro),
        publications: lines(acf, "publications", F.founder.research.publications),
        note: str(acf, "research_note", ""),
      },
      engagementsNote: str(acf, "engagements_note", ""),
      network: str(acf, "network", F.founder.network),
      contactText: str(acf, "contact_text", F.founder.contactText),
    },
  };
}

/** Newest first. */
export async function getEvents(): Promise<FutureEvent[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const items = await wpGet<WpItem[]>("events?per_page=100&orderby=event_date&order=desc&_fields=title,acf");
  if (!items) return EVENTS;
  return items.map((e) => {
    const acf = e.acf ?? {};
    const { iso, label } = formatDate(str(acf, "event_date", "19700101"));
    return {
      title: decode(e.title.rendered),
      date: label,
      iso,
      format: str(acf, "format", "Online"),
      role: str(acf, "role", ""),
      text: str(acf, "description", ""),
      host: str(acf, "host", "") || undefined,
    };
  });
}

export async function getThemes(): Promise<WorkTheme[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const items = await wpGet<WpItem[]>(
    "themes?per_page=50&orderby=menu_order&order=asc&_embed=wp:featuredmedia&_fields=slug,title,acf,_links,_embedded",
  );
  if (!items?.length) return FALLBACK_THEMES;
  return items.map((t) => {
    const acf = t.acf ?? {};
    const dark = acf.dark_card === true;
    return {
      title: decode(t.title.rendered),
      focusAreas: lines(acf, "focus_areas", []),
      icon: str(acf, "icon", "design") as CategoryIconName,
      anchor: str(acf, "anchor", t.slug),
      image: dark ? null : featured(t),
      dark,
    };
  });
}

function toPost(p: WpItem): Post {
  const { iso, label } = formatDate(p.date);
  return {
    slug: p.slug,
    title: decode(p.title.rendered),
    date: label,
    iso,
    excerpt: decode(p.excerpt?.rendered ?? ""),
    html: p.content?.rendered ?? "",
    image: featured(p),
  };
}

/**
 * Blog posts, newest first.
 * With WordPress connected, the blog shows exactly the posts published there: WordPress only shares published
 * posts (never drafts, scheduled, pending or private ones), and password-protected posts are left out too.
 * An empty list means no published posts, and the blog says so. The built-in posts are used only when no
 * WordPress is set up (local development) or it cannot be reached.
 */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  if (!WP) return FALLBACK_POSTS;
  const items = await wpGet<WpItem[]>(
    "posts?status=publish&per_page=50&_embed=wp:featuredmedia&_fields=slug,date,title,excerpt,_links,_embedded",
  );
  return items ? items.filter(isPublic).map(toPost) : FALLBACK_POSTS;
}

/** A post anyone may read: not password-protected. */
const isPublic = (p: WpItem) => !p.excerpt?.protected && !p.content?.protected;

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const builtIn = () => FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
  if (!WP) return builtIn();
  const items = await wpGet<WpItem[]>(
    `posts?status=publish&slug=${encodeURIComponent(slug)}&_embed=wp:featuredmedia&_fields=slug,date,title,excerpt,content,_links,_embedded`,
  );
  // connected: only a published, public post in WordPress opens; an unpublished or deleted one is "not found"
  if (!items) return builtIn();
  const post = items.find(isPublic);
  return post ? toPost(post) : null;
}

/** The "Privacy Notice" page in WordPress when it has content; the built-in notice otherwise. */
export async function getPrivacy(): Promise<PrivacyContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(WP_TAG);
  const fallback = { updated: PRIVACY_UPDATED, sections: PRIVACY_SECTIONS };
  const pages = await wpGet<(WpItem & { modified: string })[]>("pages?slug=privacy&_fields=content,modified");
  const page = pages?.[0];
  if (!page?.content?.rendered.trim()) return fallback;
  return { ...fallback, updated: formatDate(page.modified).label, html: page.content.rendered };
}
