/**
 * Lays edited content (from WordPress) over the built-in defaults, following the shape of the defaults:
 * - text: the edit wins when it is non-empty, otherwise the default stays (an empty field never blanks the site)
 * - numbers: the edit wins when it is a finite number (or a numeric string)
 * - objects: merged key by key; keys the defaults do not know are ignored
 * - lists: a non-empty edited list replaces the default list. Each edited item is merged over the default
 *   item at the same position (or the first default item), so a new row with a missing field still renders
 */
type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function mergeContent<T>(defaults: T, edit: unknown): T {
  return merge(defaults as unknown as Json, edit) as unknown as T;
}

function merge(def: Json, edit: unknown): Json {
  if (edit === undefined || edit === null) return def;

  if (typeof def === "string") {
    return typeof edit === "string" && edit.trim() !== "" ? edit : def;
  }
  if (typeof def === "number") {
    const n = typeof edit === "number" ? edit : typeof edit === "string" && edit.trim() !== "" ? Number(edit) : NaN;
    return Number.isFinite(n) ? n : def;
  }
  if (typeof def === "boolean") {
    return typeof edit === "boolean" ? edit : def;
  }
  if (Array.isArray(def)) {
    if (!Array.isArray(edit) || edit.length === 0) return def;
    const template = def[0];
    return edit.map((item, i) => {
      const base = def[i] ?? template;
      // a new row is merged over a blank copy of the template, not over another row's text
      return base === undefined ? (item as Json) : merge(i < def.length ? base : blank(base), item);
    });
  }
  if (isObj(def)) {
    if (!isObj(edit)) return def;
    const out: Record<string, Json> = {};
    for (const [k, v] of Object.entries(def)) out[k] = merge(v as Json, edit[k]);
    return out;
  }
  return def;
}

/** Same shape as the value, with empty text: the starting point for a row added in the editor. */
function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (Array.isArray(v)) return [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x as Json)]));
  return v;
}
