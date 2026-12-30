/* FutureARCH → Homepage and Other pages: the section editor.
 * Built for non-technical editors from the website's own content (data-defaults): a list of the page's sections,
 * every field filled with what the website shows now, plain help under tricky fields, "Changed" markers with
 * "Restore original", a page picker for links, photos from the Media Library, list items that fold to one line,
 * a search box, and a bar that warns about unsaved changes.
 * Only what an editor changes is saved (data-values); an emptied field goes back to the website's own text. */
(function ($) {
  const root = document.getElementById("fah-home-editor");
  if (!root) return;

  const DEFAULTS = JSON.parse(root.dataset.defaults || "{}");
  const VALUES = JSON.parse(root.dataset.values || "{}");
  const SITE = root.dataset.site || "";

  /* Friendly names. Anything not listed is turned from camelCase into words. */
  const SECTION_NAMES = {
    hero: "Hero (top of page)",
    theme: "Founding principle",
    who: "Who we are",
    focus: "People, Places and Planet",
    services: "What we do",
    pillars: "Seven Pillars",
    climate: "Climate risk stages",
    method: "Research to implementation",
    research: "Featured research",
    engagement: "Global Engagement",
    programmes: "Collaborate. Learn.",
    support: "Support Our Mission",
    goals: "Global Goals",
    closing: "Closing band",
    cycle: "Six-stage cycle",
    header: "Header menu",
    footer: "Footer",
    floating: "Floating buttons",
    contactForm: "Contact form",
    seo: "Search engines",
    story: "Phone story",
    howWeWork: "How We Work",
    projects: "Find out more",
    record: "Event record",
    pastLabel: "Event labels",
    intro: "Introduction",
    headings: "Headings",
    founder: "Founder photo",
    band: "Photo band",
    contribute: "What we contribute",
    details: "Founder details",
    countries: "Where we work",
    list: "Article list",
    publication: "Book review",
    labels: "Shared labels",
    evidence: "Featured evidence",
    types: "Resource types",
    data: "Visual data",
    perspectives: "Perspectives",
    core: "Core goals",
    complementary: "Complementary goals",
    guidelines: "How we use the goals",
    learning: "Ways to learn",
    summer: "Summer school",
    how: "How learning works",
    collaboration: "Programmes",
    partners: "Who we work with",
    start: "How to start",
    gallery: "Gallery",
    regions: "Regions",
    documented: "Documented engagement",
    events: "Featured events",
    structure: "How each event works",
    ways: "Ways to support",
    uses: "How support is used",
    enquiry: "Enquiry card",
    panel: "Contact panel",
    person: "Founder",
    principles: "Principles",
  };
  const SECTION_HELP = {
    services: "The five cards themselves are edited under Our Work themes.",
    engagement: "The globe's countries are fixed in the website's design.",
    goals: "Each goal shows the official UN icon for its number (1–17), with your line beside it.",
    research: "Chart values are percentages from 0 to 100.",
    hero: "The top of the page.",
    cycle: "The ring holds six stages: keep it at six.",
    labels: DEFAULTS.seo ? "Small words used across the site." : "Words used on all seven pillar pages.",
    seo: "The title shown in the browser tab and in search results, and the short description search engines show under it.",
    contactForm: "Each topic's link code is what links use to pick it, e.g. /contact?topic=research. Leave it empty for topics nobody links to.",
    record: "Write each event's status exactly as the completed or proposed word above.",
    story: "Shown on phones only, under the Our Work banner.",
    projects: "The cards link to topics on this site.",
    gallery: "Shown on the Events and Work With Us pages.",
  };
  // the homepage hero has the four theme labels; inner-page heroes do not
  if (DEFAULTS.hero && DEFAULTS.hero.focus) SECTION_HELP.hero = "The four theme labels keep their icons, in this order: homes, floods and heat, greener towns, water.";
  const FIELD_NAMES = {
    src: "Image",
    image: "Image",
    photo: "Image",
    alt: "Image description (for screen readers)",
    href: "Link",
    cta: "Link text",
    n: "Goal number (1–17)",
    eyebrow: "Small label above the heading",
    title: "Heading",
    lead: "Introduction",
    text: "Text",
    body: "Text",
    caption: "Caption and credit",
    titleLines: "Heading, one line each",
    primary: "Main button",
    secondary: "Second button",
    button: "Button",
    actions: "Buttons",
    label: "Text",
    value: "Value",
    items: "Items",
    steps: "Steps",
    slides: "Background photos",
    focus: "Theme labels",
    facts: "Facts",
    photos: "Photos",
    cards: "Cards",
    rows: "Chart rows",
    chartLabel: "Chart heading",
    contributionLabel: "Contribution label",
    role: "Contribution text",
    source: "Source note",
    contribution: "Contribution note",
    globeCaption: "Globe caption",
    emergingLabel: "Emerging collaborations label",
    emergingNote: "Emerging collaborations note",
    closing: "Closing line",
    line: "Line",
    accent: "Heading, second part",
    description: "Introduction",
    date: "Date",
    place: "Place",
    name: "Name",
    menu: "Menu links",
    skipLink: "Skip link (for keyboard users)",
    columns: "Link columns",
    links: "Links",
    contactTitle: "Contact heading",
    privacyLabel: "Privacy link text",
    supportLabel: "Support button text",
    supportHref: "Support button link",
    whatsappMessage: "WhatsApp opening message",
    code: "Link code (?topic=)",
    home: "Homepage",
    about: "About",
    leadership: "Leadership",
    academy: "Academy",
    blog: "Blog",
    contact: "Contact",
    donate: "Support Our Mission",
    events: "Events",
    "global-dialogue": "Global Dialogue",
    "global-engagement": "Global Engagement",
    knowledge: "Knowledge Hub",
    "our-approach": "Our Approach",
    "our-focus": "Our Focus",
    privacy: "Privacy Notice",
    research: "Research",
    sdg: "SDGs",
    "work-with-us": "Work With Us",
    work: "Our Work",
    hintGuided: "Hint while scrolling",
    hintSwipe: "Hint when swiping",
    endLabel: "Last card link text",
    endHref: "Last card link",
    philosophyFirst: "Closing line, bold part",
    philosophySecond: "Closing line, rest",
    filters: "Topic buttons",
    featured: "Large card",
    stats: "Figures",
    allLabel: "Show-all button",
    past: "Past event label",
    upcoming: "Upcoming event label",
    authors: "Authors",
    cover: "Cover image",
    coverAlt: "Cover description (for screen readers)",
    subtitle: "Subtitle",
    empty: "Text when there are no posts",
    posted: "Before the date",
    readLabel: "Link text",
    centreTitle: "Centre heading",
    centreLines: "Centre lines",
    stages: "Stages",
    output: "Expected output",
    detail: "What the stage involves",
    outputLabel: "Label before the output",
    note: "Note",
    hubTitle: "Centre heading",
    hubText: "Centre text",
    status: "Status label",
    topicsTitle: "Topics heading",
    topics: "Topics",
    pendingPlace: "Reserved space: place",
    pendingText: "Reserved space: text",
    referencesLabel: "References label",
    references: "References",
    connects: "From pressure to response (three steps)",
    priorities: "Research priorities",
    side: "Side photo",
    credit: "Credit",
    questions: "Questions line",
    tag: "Tag",
    connectsEyebrow: "Chain label",
    connectsTitle: "Chain heading",
    prioritiesTitle: "Priorities heading",
    exploreLabel: "Research button text",
    exploreHref: "Research button link",
    collaborateLabel: "Collaborate button text",
    nextPrefix: "Before the next pillar's name",
    nextLabel: "Next pillar button",
    allLabel: "All pillars button",
  };
  const IMAGE_KEYS = ["src", "image", "photo"];
  const LONG_KEYS = ["text", "body", "lead", "description", "caption", "role", "source", "closing", "contribution", "line"];

  const words = (k) => FIELD_NAMES[k] || k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const blank = (v) =>
    typeof v === "string" ? "" : typeof v === "number" ? "" : Array.isArray(v) ? [] : isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) : v;
  const preview = (src) => (!src ? "" : /^https?:/.test(src) ? src : SITE + src);
  const el = (tag, attrs = {}, kids = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (v !== undefined && v !== null) n.setAttribute(k, v);
    }
    for (const c of [].concat(kids)) if (c) n.append(c);
    return n;
  };

  /* ---------------------------------------------------------------- help for non-technical editors */

  const FIELD_HELP = {
    alt: "Describe the photo in a few words for people who cannot see it, e.g. “Families outside new homes”.",
    coverAlt: "Describe the cover in a few words for people who cannot see it.",
    caption: "Shown with the photo. Keep the photographer's or agency's credit.",
    credit: "Who took the photo, or where it comes from.",
    code: "Links use this to pick the topic, e.g. /contact?topic=research. Leave empty if nothing links to it.",
    n: "A number from 1 to 17. The official UN icon for that goal is shown.",
    value: "A number. Chart values are percentages from 0 to 100.",
    status: "Write the completed or proposed word exactly as it is written above.",
    whatsappMessage: "The first words of the WhatsApp message a visitor sends.",
    skipLink: "Only seen by people using a keyboard to move through the page.",
  };
  const LINK_KEYS = (k) => k === "href" || /Href$/.test(k);
  const PAGES = JSON.parse(root.dataset.pages || "[]"); // [{ path, label }]
  const pageName = (v) => (PAGES.find((p) => p.path === v) || {}).label;
  const SEO_LIMITS = { title: 60, description: 160 };

  // one list of the website's pages for every link field
  if (PAGES.length && !document.getElementById("fah-pages")) {
    const dl = el("datalist", { id: "fah-pages" });
    for (const p of PAGES) dl.append(el("option", { value: p.path, label: p.label }));
    document.body.append(dl);
  }

  /* ---------------------------------------------------------------- fields */

  const put = (parent, node) => node && parent.append(node);
  let markDirty = () => {};

  function field(key, def, val) {
    // an empty list has no shape to follow (e.g. a pillar shown with a photo instead of a chain): nothing to edit
    if (Array.isArray(def) && def.length === 0) return null;
    if (Array.isArray(def)) return listField(key, def, Array.isArray(val) ? val : null);
    if (isObj(def)) return groupField(key, def, isObj(val) ? val : {});
    if (IMAGE_KEYS.includes(key)) return imageField(key, def, val);
    return textField(key, def, val);
  }

  /** The row under a field: help text, "Changed" and "Restore original". */
  function fieldFoot(key, input, onRestore) {
    const help = FIELD_HELP[key] ? el("span", { class: "fah-h-help", text: FIELD_HELP[key] }) : null;
    const badge = el("span", { class: "fah-h-badge", text: "Changed" });
    const restore = el("button", { type: "button", class: "button-link fah-h-restore", text: "Restore original" });
    restore.addEventListener("click", () => {
      input.value = input.dataset.default || "";
      onRestore && onRestore();
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    return el("div", { class: "fah-h-foot" }, [help, el("span", { class: "fah-h-state" }, [badge, restore])]);
  }

  function textField(key, def, val) {
    const long = LONG_KEYS.includes(key) || String(def).length > 90;
    const input = long
      ? el("textarea", { rows: Math.min(6, Math.max(2, Math.ceil(String(def).length / 80))), class: "large-text" })
      : el("input", { type: typeof def === "number" ? "number" : "text", step: typeof def === "number" ? "any" : undefined, class: "regular-text" });
    input.dataset.key = key;
    input.dataset.kind = typeof def === "number" ? "number" : "text";
    // the field shows what the website shows now: the saved edit, or else the website's own text.
    // That own text is kept as the default (and as the grey hint when the field is emptied), and a value
    // equal to it is not saved, so later updates to the website's text still come through.
    const own = def === "" || def === undefined || def === null ? "" : String(def);
    input.dataset.default = own;
    input.placeholder = own;
    input.value = val === undefined || val === null || val === "" ? own : String(val);
    const wrap = el("label", { class: "fah-h-field" }, [el("span", { class: "fah-h-label", text: words(key) }), input]);

    // links: pick one of the website's pages, or paste any web address
    if (LINK_KEYS(key)) {
      input.setAttribute("list", "fah-pages");
      input.placeholder = own || "Choose a page or paste a web address";
      const where = el("span", { class: "fah-h-where" });
      const show = () => {
        const name = pageName(input.value.trim());
        where.textContent = name ? `Opens: ${name}` : /^https?:/.test(input.value) ? "Opens another website" : "";
      };
      input.addEventListener("input", show);
      show();
      wrap.append(where);
    }

    wrap.append(fieldFoot(key, input));
    return wrap;
  }

  function imageField(key, def, val) {
    const input = el("input", { type: "text", class: "regular-text fah-h-img-url", placeholder: def || "" });
    input.dataset.key = key;
    input.dataset.kind = "text";
    input.dataset.default = def || "";
    input.value = val || def || "";
    const img = el("img", { class: "fah-h-img-preview", alt: "" });
    const empty = el("span", { class: "fah-h-img-empty", text: "No photo" });
    const show = () => {
      const src = preview(input.value || def);
      img.src = src;
      img.hidden = !src;
      empty.hidden = !!src;
    };
    show();
    input.addEventListener("input", show);
    const pick = el("button", { type: "button", class: "button", text: "Choose or upload a photo" });
    pick.addEventListener("click", () => {
      const frame = wp.media({ title: "Choose a photo", button: { text: "Use this photo" }, library: { type: "image" }, multiple: false });
      frame.on("select", () => {
        const a = frame.state().get("selection").first().toJSON();
        input.value = a.url;
        show();
        // fill an empty description from the photo's own alt text
        const alt = input.closest(".fah-h-group, .fah-h-row")?.querySelector('[data-key="alt"]');
        if (alt && !alt.value && a.alt) alt.value = a.alt;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      });
      frame.open();
    });
    const details = el("details", { class: "fah-h-img-advanced" }, [el("summary", { text: "Photo address" }), input]);
    const wrap = el("div", { class: "fah-h-field fah-h-image" }, [
      el("span", { class: "fah-h-label", text: words(key) }),
      el("div", { class: "fah-h-image-row" }, [
        el("div", { class: "fah-h-img-box" }, [img, empty]),
        el("div", { class: "fah-h-img-side" }, [
          pick,
          el("span", { class: "fah-h-help", text: "Large photos (at least 1,600 pixels wide) look best. Check you have permission to use them." }),
          details,
        ]),
      ]),
    ]);
    wrap.append(fieldFoot(key, input, show));
    return wrap;
  }

  function groupField(key, def, val) {
    const box = el("fieldset", { class: "fah-h-group" });
    box.dataset.key = key;
    box.dataset.kind = "object";
    if (key) box.append(el("legend", { text: words(key) }));
    for (const [k, d] of Object.entries(def)) put(box, field(k, d, val[k]));
    return box;
  }

  const singular = (label) => label.replace(/ies$/, "y").replace(/s$/, "").toLowerCase();

  function listField(key, def, val) {
    const template = def[0];
    const wrap = el("div", { class: "fah-h-list" });
    wrap.dataset.key = key;
    wrap.dataset.kind = "list";
    wrap.dataset.defaultCount = String(def.length);
    const rows = el("div", { class: "fah-h-rows" });
    const label = el("span", { class: "fah-h-label", text: words(key) });
    // no saved list yet: show the website's rows, each field filled with what the site shows now
    const start = val && val.length ? val : def.map(() => undefined);
    start.forEach((v, i) => rows.append(row(template, def[i], v)));
    const add = el("button", { type: "button", class: "button fah-h-add", text: "+ Add " + (singular(words(key)) || "item") });
    add.addEventListener("click", () => {
      const r = row(template, blank(template), undefined, true);
      rows.append(r);
      wrap.dataset.touched = "1";
      markDirty();
      r.querySelector("input, textarea")?.focus();
    });
    wrap.append(label, rows, add);
    return wrap;
  }

  /** A list item, folded to one line ("3. Water Security & …") until opened. */
  function row(template, def, val, open = false) {
    const r = el("details", { class: "fah-h-row" });
    if (open) r.open = true;
    const title = el("span", { class: "fah-h-row-title" });
    const tools = el("span", { class: "fah-h-row-tools" });
    const btn = (text, label, fn) => {
      const b = el("button", { type: "button", class: "button button-small", text, title: label, "aria-label": label });
      b.addEventListener("click", (e) => {
        e.preventDefault(); // a click on a tool must not open or close the item
        // mark the list first: after "Remove" the row is no longer on the page
        const list = r.closest(".fah-h-list");
        if (list) list.dataset.touched = "1";
        fn();
        markDirty();
      });
      return b;
    };
    tools.append(
      btn("↑", "Move up", () => r.previousElementSibling && r.parentNode.insertBefore(r, r.previousElementSibling)),
      btn("↓", "Move down", () => r.nextElementSibling && r.parentNode.insertBefore(r.nextElementSibling, r)),
      btn("Remove", "Remove this item", () => r.remove()),
    );
    r.append(el("summary", {}, [title, el("span", { class: "fah-h-badge", text: "Changed" }), tools]));
    const body = el("div", { class: "fah-h-row-body" });
    const d = def === undefined ? blank(template) : def;
    if (isObj(template))
      for (const [k, t] of Object.entries(template)) {
        const f = field(k, d[k] ?? blank(t), val ? val[k] : undefined);
        // a new row has empty values; number fields (goal number, chart value) stay number fields
        if (f && typeof t === "number") {
          const input = f.querySelector(`[data-key="${k}"]`);
          if (input && input.dataset.kind === "text") {
            input.type = "number";
            input.step = "any";
            input.dataset.kind = "number";
          }
        }
        put(body, f);
      }
    else put(body, field("text", d, val));
    r.append(body);
    return r;
  }

  /* ---------------------------------------------------------------- reading the form back */

  const OWNERS = ".fah-h-group, .fah-h-list, .fah-h-row, .fah-h-section";
  /** The fields that belong directly to a container (not to a group, list or row inside it). */
  const own = (container) =>
    [...container.querySelectorAll("[data-key]")].filter((n) => n !== container && n.parentElement.closest(OWNERS) === container);
  const isEmpty = (v) =>
    isObj(v) ? Object.values(v).every(isEmpty) : Array.isArray(v) ? v.every(isEmpty) : v === "" || v === undefined;

  function read(node) {
    const kind = node.dataset.kind;
    if (kind === "list") {
      const touched = node.dataset.touched === "1";
      // once rows are added, removed or moved, positions no longer line up with the website's rows,
      // so every row is saved with its own full content (an empty field takes the text it was showing)
      const items = [...node.querySelector(".fah-h-rows").children].map((r) => readRow(r, touched));
      // an untouched list with only empty fields is not an edit: the website keeps its own list
      const untouched = !touched && items.length === Number(node.dataset.defaultCount) && items.every(isEmpty);
      return untouched ? undefined : items;
    }
    if (kind === "object") {
      const out = {};
      for (const n of own(node)) {
        const v = read(n);
        if (v !== undefined && !(isObj(v) && !Object.keys(v).length)) out[n.dataset.key] = v;
      }
      return out;
    }
    const raw = node.value.trim();
    // empty, or still the website's own text: not an edit
    if (raw === "" || raw === (node.dataset.default || "").trim()) return undefined;
    return kind === "number" ? Number(raw) : raw;
  }

  /** A field's value, or (when asked) the website text it shows as placeholder. */
  function readFull(node) {
    const kind = node.dataset.kind;
    if (kind === "list" || kind === "object") {
      if (kind === "list") return [...node.querySelector(".fah-h-rows").children].map((r) => readRow(r, true));
      const out = {};
      for (const n of own(node)) out[n.dataset.key] = readFull(n);
      return out;
    }
    const raw = node.value.trim() || (node.placeholder || "").trim();
    return kind === "number" ? (raw === "" ? "" : Number(raw)) : raw;
  }

  /** A row keeps every field, empty or not, so it keeps its place; empty fields fall back on the site. */
  function readRow(r, full = false) {
    const fields = own(r);
    const get = (n) => (full ? readFull(n) : read(n));
    if (fields.length === 1 && fields[0].dataset.key === "text" && fields[0].dataset.kind !== "object") return get(fields[0]) ?? "";
    const out = {};
    for (const n of fields) {
      const v = get(n);
      out[n.dataset.key] = v === undefined ? "" : v;
    }
    return out;
  }

  /* ---------------------------------------------------------------- screen: sections list, search, panels */

  const form = document.getElementById("fah-home-form");
  const tabInput = form.querySelector('[name="tab"]');
  const keys = Object.keys(DEFAULTS);
  const want = root.dataset.tab && keys.includes(root.dataset.tab) ? root.dataset.tab : keys[0];
  const sectionName = (k) =>
    SECTION_NAMES[k] || (isObj(DEFAULTS[k]) && typeof DEFAULTS[k].name === "string" ? DEFAULTS[k].name : words(k));

  const side = el("nav", { class: "fah-h-side", "aria-label": "Sections of this page" });
  const panels = el("div", { class: "fah-h-panels" });
  const links = {};

  function show(k) {
    for (const [key, a] of Object.entries(links)) a.classList.toggle("is-active", key === k);
    panels.querySelectorAll(":scope > .fah-h-section").forEach((p) => (p.hidden = p.dataset.key !== k));
    tabInput.value = k;
  }

  keys.forEach((k, i) => {
    const a = el("a", { href: "#" + k, class: "fah-h-side-link" }, [
      el("span", { class: "fah-h-side-n", text: String(i + 1) }),
      el("span", { class: "fah-h-side-name", text: sectionName(k) }),
      el("span", { class: "fah-h-count" }),
    ]);
    a.addEventListener("click", (e) => {
      e.preventDefault();
      show(k);
      panels.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    links[k] = a;
    side.append(a);

    const panel = el("section", { class: "fah-h-section", id: "fah-h-" + k });
    panel.dataset.key = k;
    panel.dataset.kind = "object";
    panel.append(el("h2", { class: "fah-h-section-title", text: sectionName(k) }));
    if (SECTION_HELP[k]) panel.append(el("p", { class: "fah-h-section-help", text: SECTION_HELP[k] }));
    for (const [fk, d] of Object.entries(DEFAULTS[k])) put(panel, field(fk, d, (VALUES[k] || {})[fk]));

    // undo every change in this section, with a second click to confirm (no pop-up)
    const reset = el("button", { type: "button", class: "button-link fah-h-reset", text: "Undo all changes in this section" });
    let armed = 0;
    reset.addEventListener("click", () => {
      if (!armed) {
        reset.textContent = "Click again to undo every change in this section";
        armed = setTimeout(() => ((armed = 0), (reset.textContent = "Undo all changes in this section")), 4000);
        return;
      }
      clearTimeout(armed);
      armed = 0;
      reset.textContent = "Undo all changes in this section";
      for (const n of own(panel)) n.closest(".fah-h-field, .fah-h-group, .fah-h-list, .fah-h-image")?.remove();
      for (const [fk, d] of Object.entries(DEFAULTS[k])) {
        const f = field(fk, d, undefined);
        if (f) panel.insertBefore(f, reset);
      }
      decorate(panel);
      markDirty();
    });
    panel.append(reset);
    panels.append(panel);
  });

  /* search: find a field by its name or its text, then jump to it */
  const search = el("input", { type: "search", class: "fah-h-search", placeholder: "Search this page’s text, e.g. “summer school”", "aria-label": "Search the fields on this page" });
  const results = el("ul", { class: "fah-h-results", hidden: "" });
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    results.replaceChildren();
    if (q.length < 2) return (results.hidden = true);
    const hits = [];
    for (const f of panels.querySelectorAll(".fah-h-field")) {
      const input = f.querySelector("[data-key]");
      const label = f.querySelector(".fah-h-label")?.textContent || "";
      const text = input ? input.value : "";
      if (!(label + " " + text).toLowerCase().includes(q)) continue;
      const section = f.closest(".fah-h-section").dataset.key;
      hits.push({ f, input, section, label, text });
      if (hits.length >= 12) break;
    }
    if (!hits.length) results.append(el("li", { class: "fah-h-none", text: "Nothing found on this page." }));
    for (const h of hits) {
      const b = el("button", { type: "button" }, [
        el("strong", { text: `${sectionName(h.section)} › ${h.label}` }),
        el("span", { text: h.text.length > 90 ? h.text.slice(0, 90) + "…" : h.text }),
      ]);
      b.addEventListener("click", () => {
        show(h.section);
        for (let d = h.f.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
        h.f.scrollIntoView({ block: "center", behavior: "smooth" });
        h.f.classList.add("is-found");
        setTimeout(() => h.f.classList.remove("is-found"), 2000);
        h.input?.focus({ preventScroll: true });
        results.hidden = true;
      });
      results.append(el("li", {}, [b]));
    }
    results.hidden = false;
  });

  const view = root.dataset.view
    ? el("a", { class: "button fah-h-view", href: root.dataset.view, target: "_blank", rel: "noopener", text: "View on website ↗" })
    : null;
  const toolbar = el("div", { class: "fah-h-toolbar" }, [el("div", { class: "fah-h-search-box" }, [search, results]), view]);
  root.append(toolbar, el("div", { class: "fah-h-layout" }, [side, panels]));

  /* ---------------------------------------------------------------- live state: changed fields, counts, row titles */

  const changed = (input) => (input.value.trim() || "") !== (input.dataset.default || "").trim() && input.value.trim() !== "";

  function seoCounter(input) {
    const limit = SEO_LIMITS[input.dataset.key];
    if (!limit || !input.closest('.fah-h-section[data-key="seo"]')) return;
    const wrap = input.closest(".fah-h-field");
    // say plainly what these two fields are
    wrap.querySelector(".fah-h-label").textContent =
      input.dataset.key === "title" ? "Title in the browser tab and search results" : "Description in search results";
    let c = wrap.querySelector(".fah-h-chars");
    if (!c) wrap.querySelector(".fah-h-foot").prepend((c = el("span", { class: "fah-h-chars" })));
    const n = input.value.trim().length;
    c.textContent = `${n} / ${limit} characters` + (n > limit ? ": search results may cut it short" : "");
    c.classList.toggle("is-over", n > limit);
  }

  const TITLE_KEYS = ["title", "name", "label", "line", "text", "caption", "date"];
  function rowTitle(r) {
    // the item's name in the folded line: its title or name if it has one, else its first text
    const texts = [...r.querySelectorAll('.fah-h-row-body [data-kind="text"]')].filter(
      (i) => !IMAGE_KEYS.includes(i.dataset.key) && !LINK_KEYS(i.dataset.key) && i.dataset.key !== "alt" && i.value.trim(),
    );
    const first = TITLE_KEYS.map((k) => texts.find((i) => i.dataset.key === k)).find(Boolean) || texts[0];
    const n = [...r.parentNode.children].indexOf(r) + 1;
    const t = first ? first.value.trim() : "New item";
    r.querySelector(":scope > summary .fah-h-row-title").textContent = `${n}. ${t.length > 70 ? t.slice(0, 70) + "…" : t}`;
    const touchedList = r.closest(".fah-h-list")?.dataset.touched === "1";
    r.classList.toggle("is-changed", !!r.querySelector(".fah-h-field.is-changed") || (touchedList && !r.dataset.orig));
  }

  function refreshField(input) {
    const wrap = input.closest(".fah-h-field");
    if (wrap) wrap.classList.toggle("is-changed", changed(input));
    seoCounter(input);
  }

  function refreshCounts() {
    for (const p of panels.querySelectorAll(":scope > .fah-h-section")) {
      let n = p.querySelectorAll(".fah-h-field.is-changed").length;
      n += p.querySelectorAll('.fah-h-list[data-touched="1"]').length;
      const c = links[p.dataset.key].querySelector(".fah-h-count");
      c.textContent = n ? `${n} changed` : "";
      c.hidden = !n;
    }
    panels.querySelectorAll(".fah-h-row").forEach(rowTitle);
  }

  function decorate(scope) {
    scope.querySelectorAll('[data-kind="text"], [data-kind="number"]').forEach(refreshField);
    scope.querySelectorAll(".fah-h-row").forEach((r) => (r.dataset.orig = "1"));
    refreshCounts();
  }

  /* ---------------------------------------------------------------- unsaved changes: sticky bar and leave warning */

  const bar = form.querySelector(".fah-home-submit");
  const state = el("span", { class: "fah-h-status", text: "No unsaved changes" });
  bar.prepend(state);
  let dirty = false;
  markDirty = () => {
    dirty = true;
    bar.classList.add("is-dirty");
    state.textContent = "You have unsaved changes";
    refreshCounts();
  };
  panels.addEventListener("input", (e) => {
    if (e.target.matches("[data-key]")) {
      refreshField(e.target);
      markDirty();
    }
  });
  window.addEventListener("beforeunload", (e) => {
    if (!dirty) return;
    e.preventDefault();
    e.returnValue = "";
  });

  decorate(panels);
  show(want);

  /* ---------------------------------------------------------------- save */

  $(form).on("submit", function () {
    dirty = false;
    const out = {};
    panels.querySelectorAll(":scope > .fah-h-section").forEach((p) => {
      const v = read(p);
      if (Object.keys(v).length) out[p.dataset.key] = v;
    });
    this.querySelector('[name="sections"]').value = JSON.stringify(out);
    state.textContent = "Saving…";
  });
})(jQuery);
