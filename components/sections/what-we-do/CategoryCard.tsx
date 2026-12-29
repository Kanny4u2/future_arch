import type { WorkTheme } from "@/content/defaults";
import { PLAIN_THEMES } from "@/content/what-we-do";
import { titleCase } from "@/lib/title-case";

/** One theme: photo, short name, one plain sentence. Themes added in WordPress fall back to their own title and list. */
export default function CategoryCard({ theme: t }: { theme: WorkTheme }) {
  const plain = PLAIN_THEMES[t.anchor];
  const image = plain?.image ?? t.image;
  return (
    <a className="cat" href={`/work#${t.anchor}`}>
      {image && <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width="1600" height="1200" />}
      <h3>{titleCase(plain?.title ?? t.title)}</h3>
      <p>{plain?.text ?? t.focusAreas.join(", ")}</p>
    </a>
  );
}
