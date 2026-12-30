/* FutureARCH → Homepage.
 * Builds the form from the website's own homepage content (data-defaults): one tab per section, a text box per
 * field, an image picker for photos, and add / remove / reorder for lists. Only what an editor changes is saved
 * (data-values); empty fields show the website's text as grey placeholder and fall back to it on the site. */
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

  /* ---------------------------------------------------------------- fields */

  const put = (parent, node) => node && parent.append(node);

  function field(key, def, val) {
    // an empty list has no shape to follow (e.g. a pillar shown with a photo instead of a chain): nothing to edit
    if (Array.isArray(def) && def.length === 0) return null;
    if (Array.isArray(def)) return listField(key, def, Array.isArray(val) ? val : null);
    if (isObj(def)) return groupField(key, def, isObj(val) ? val : {});
    if (IMAGE_KEYS.includes(key)) return imageField(key, def, val);
    return textField(key, def, val);
  }

  function textField(key, def, val) {
    const long = LONG_KEYS.includes(key) || String(def).length > 90;
    const input = long
      ? el("textarea", { rows: Math.min(6, Math.max(2, Math.ceil(String(def).length / 90))), class: "large-text" })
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
    return el("label", { class: "fah-h-field" }, [el("span", { class: "fah-h-label", text: words(key) }), input]);
  }

  function imageField(key, def, val) {
    const input = el("input", { type: "text", class: "regular-text fah-h-img-url", placeholder: def || "" });
    input.dataset.key = key;
    input.dataset.kind = "text";
    input.dataset.default = def || "";
    input.value = val || def || "";
    const img = el("img", { class: "fah-h-img-preview", alt: "" });
    const show = () => {
      const src = preview(input.value || def);
      img.src = src;
      img.hidden = !src;
    };
    show();
    input.addEventListener("input", show);
    const pick = el("button", { type: "button", class: "button", text: "Choose image" });
    pick.addEventListener("click", () => {
      const frame = wp.media({ title: "Choose image", button: { text: "Use this image" }, library: { type: "image" }, multiple: false });
      frame.on("select", () => {
        const a = frame.state().get("selection").first().toJSON();
        input.value = a.url;
        show();
        // fill an empty description from the image's own alt text
        const alt = input.closest(".fah-h-group, .fah-h-row")?.querySelector('[data-key="alt"]');
        if (alt && !alt.value && a.alt) alt.value = a.alt;
      });
      frame.open();
    });
    const reset = el("button", { type: "button", class: "button-link", text: "Use the website's image" });
    reset.addEventListener("click", () => {
      input.value = def || "";
      show();
    });
    return el("div", { class: "fah-h-field fah-h-image" }, [
      el("span", { class: "fah-h-label", text: words(key) }),
      el("div", { class: "fah-h-image-row" }, [img, el("div", {}, [input, el("div", { class: "fah-h-image-actions" }, [pick, reset])])]),
    ]);
  }

  function groupField(key, def, val) {
    const box = el("fieldset", { class: "fah-h-group" });
    box.dataset.key = key;
    box.dataset.kind = "object";
    if (key) box.append(el("legend", { text: words(key) }));
    for (const [k, d] of Object.entries(def)) put(box, field(k, d, val[k]));
    return box;
  }

  function listField(key, def, val) {
    const template = def[0];
    const wrap = el("div", { class: "fah-h-list" });
    wrap.dataset.key = key;
    wrap.dataset.kind = "list";
    wrap.dataset.defaultCount = String(def.length);
    const rows = el("div", { class: "fah-h-rows" });
    const label = el("span", { class: "fah-h-label", text: words(key) });
    // no saved list yet: show the website's rows with empty fields and its text as placeholders
    const start = val && val.length ? val : def.map(() => undefined);
    start.forEach((v, i) => rows.append(row(template, def[i], v)));
    const add = el("button", { type: "button", class: "button", text: "Add " + (words(key).replace(/s$/, "").toLowerCase() || "item") });
    add.addEventListener("click", () => {
      rows.append(row(template, blank(template), undefined));
      wrap.dataset.touched = "1";
    });
    wrap.append(label, rows, add);
    return wrap;
  }

  function row(template, def, val) {
    const r = el("div", { class: "fah-h-row" });
    const tools = el("div", { class: "fah-h-row-tools" });
    const btn = (text, title, fn) => {
      const b = el("button", { type: "button", class: "button button-small", text, title, "aria-label": title });
      b.addEventListener("click", () => {
        // mark the list first: after "Remove" the row is no longer on the page
        const list = r.closest(".fah-h-list");
        if (list) list.dataset.touched = "1";
        fn();
      });
      return b;
    };
    tools.append(
      btn("↑", "Move up", () => r.previousElementSibling && r.parentNode.insertBefore(r, r.previousElementSibling)),
      btn("↓", "Move down", () => r.nextElementSibling && r.parentNode.insertBefore(r.nextElementSibling, r)),
      btn("Remove", "Remove this item", () => r.remove()),
    );
    r.append(tools);
    const d = def === undefined ? blank(template) : def;
    if (isObj(template)) for (const [k, t] of Object.entries(template)) put(r, field(k, d[k] ?? blank(t), val ? val[k] : undefined));
    else put(r, field("text", d, val));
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

  /* ---------------------------------------------------------------- tabs */

  const keys = Object.keys(DEFAULTS);
  const nav = el("nav", { class: "nav-tab-wrapper fah-h-tabs" });
  const panels = el("div", { class: "fah-h-panels" });
  const want = root.dataset.tab && keys.includes(root.dataset.tab) ? root.dataset.tab : keys[0];

  keys.forEach((k) => {
    const name = SECTION_NAMES[k] || (isObj(DEFAULTS[k]) && typeof DEFAULTS[k].name === "string" ? DEFAULTS[k].name : words(k));
    const tab = el("a", { href: "#" + k, class: "nav-tab" + (k === want ? " nav-tab-active" : ""), text: name });
    const panel = el("div", { class: "fah-h-section", id: "fah-h-" + k });
    panel.dataset.key = k;
    panel.dataset.kind = "object";
    panel.hidden = k !== want;
    if (SECTION_HELP[k]) panel.append(el("p", { class: "description", text: SECTION_HELP[k] }));
    for (const [fk, d] of Object.entries(DEFAULTS[k])) put(panel, field(fk, d, (VALUES[k] || {})[fk]));
    const reset = el("button", { type: "button", class: "button-link fah-h-reset", text: "Reset this section to the website's text" });
    reset.addEventListener("click", () => {
      // drop every edit in this section: fields empty, lists back to the website's rows
      for (const n of own(panel)) n.closest(".fah-h-field, .fah-h-group, .fah-h-list, .fah-h-image")?.remove();
      for (const [fk, d] of Object.entries(DEFAULTS[k])) { const f = field(fk, d, undefined); if (f) panel.insertBefore(f, reset); }
    });
    panel.append(reset);
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      nav.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("nav-tab-active", t === tab));
      panels.querySelectorAll(".fah-h-section").forEach((p) => (p.hidden = p !== panel));
      document.querySelector('#fah-home-form [name="tab"]').value = k;
    });
    nav.append(tab);
    panels.append(panel);
  });
  root.append(nav, panels);
  document.querySelector('#fah-home-form [name="tab"]').value = want;

  /* ---------------------------------------------------------------- save */

  $("#fah-home-form").on("submit", function () {
    const out = {};
    panels.querySelectorAll(":scope > .fah-h-section").forEach((p) => {
      const v = read(p);
      if (Object.keys(v).length) out[p.dataset.key] = v;
    });
    this.querySelector('[name="sections"]').value = JSON.stringify(out);
  });
})(jQuery);
