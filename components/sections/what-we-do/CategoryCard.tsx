import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import type { WorkTheme } from "@/content/defaults";

export default function CategoryCard({ theme: t, delay }: { theme: WorkTheme; delay: number }) {
  if (t.dark) {
    return (
      <article className={cx("cat ai", reveal(delay))}>
        <div className="ai-net" aria-hidden="true"></div>
        <div className="cat-head">
          <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
          <h3>{t.title}</h3>
        </div>
        <ul className="cat-list">
          {t.focusAreas.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="cat-photo">
          <img
            src={t.image?.src ?? "/images/site/plot-3-house-for-sale.webp"}
            alt={t.image?.alt ?? "A finished family home"}
            loading="lazy"
            width="1600"
            height="1000"
          />
        </div>
      </article>
    );
  }
  return (
    <article className={cx("cat", reveal(delay))}>
      <div className="cat-head">
        <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
        <h3>{t.title}</h3>
      </div>
      <ul className="cat-list">
        {t.focusAreas.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {t.image && (
        <div className="cat-photo">
          <img src={t.image.src} alt={t.image.alt} loading="lazy" width="1600" height="1000" />
        </div>
      )}
    </article>
  );
}
