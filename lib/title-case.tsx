import type { ReactNode } from "react";

/**
 * Proper Title Case for headings (client request, Dec 2026).
 * The heading CSS capitalises every word; this keeps the short words lower-case
 * ("Research and Advice for Safer, Affordable Homes") by wrapping them in a span
 * that opts out of the capitalising. The first and last word, and a word after
 * a colon, dash or full stop, always keep their capital.
 */
const SMALL = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into",
  "nor", "of", "on", "or", "per", "the", "to", "via", "vs", "with",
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
