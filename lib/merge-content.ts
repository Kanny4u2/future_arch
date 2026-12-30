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

function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (Array.isArray(v)) return [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x as Json)]));
  return v;
}
