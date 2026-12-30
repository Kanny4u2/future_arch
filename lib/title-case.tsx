import type { ReactNode } from "react";

const SMALL = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "from",
  "in",
  "into",
  "nor",
  "of",
  "on",
  "or",
  "per",
  "the",
  "to",
  "via",
  "vs",
  "with",
]);

export function titleCase(node: ReactNode): ReactNode {
  if (typeof node !== "string") return node;
  const parts = node.split(/(\s+)/);
  const words = parts.filter((p) => p.trim());
  let wordIndex = 0;
  let afterBreak = true;
  return parts.map((part, i) => {
    if (!part.trim()) return part;
    const index = wordIndex++;
    const bare = part.toLowerCase().replace(/[^a-z]/g, "");
    const keep = !afterBreak && index !== words.length - 1 && SMALL.has(bare) && part === part.toLowerCase();
    afterBreak = /[:.?—–]$/.test(part) || part === "—" || part === "–";
    return keep ? (
      <span key={i} className="tt-none">
        {part}
      </span>
    ) : (
      part
    );
  });
}
