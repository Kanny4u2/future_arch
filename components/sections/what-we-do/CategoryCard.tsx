import WithArrow from "@/components/ui/WithArrow";
import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import type { ServiceCategory } from "@/content/what-we-do";

export default function CategoryCard({ category: c, delay }: { category: ServiceCategory; delay: number }) {
  return (
    <article className={cx("cat", reveal(delay))} data-tilt="6">
      <div className="cat-head">
        <span className="cat-ic">{CATEGORY_ICONS[c.icon]}</span>
        <h3>{c.title}</h3>
      </div>
      <ul className="cat-list">
        {c.services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="cat-photo">
        <img src={c.image.src} alt={c.image.alt} loading="lazy" width="1600" height="1000" />
      </div>
      <a className="txtlink cat-link" href="/themes.html">
        <WithArrow>{c.link}</WithArrow>
      </a>
    </article>
  );
}
