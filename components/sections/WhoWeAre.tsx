import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { cx, reveal } from "@/lib/classnames";
import { HOME_SECTIONS, type HomeSections } from "@/content/home-sections";

/** Who we are: the intro on the left, real photos on the right. The figures live in <Figures />. */
export default function WhoWeAre({ content = HOME_SECTIONS.who }: { content?: HomeSections["who"] }) {
  // the collage is laid out for three photos: one tall, two stacked
  const photos = content.photos.filter((p) => p.src).slice(0, 3);
  return (
    <section className="who" id="about">
      <div className="container who-grid">
        <div className="who-intro">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.heading}
            description={content.text}
          />
          {content.facts.length > 0 && (
            <dl className="who-facts reveal d2">
              {content.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <a href={content.link.href} className="txtlink reveal d3">
            <WithArrow>{content.link.label}</WithArrow>
          </a>
        </div>
        <div className="who-collage">
          {photos.map((p, i) => (
            <figure key={p.src} className={cx("who-photo", `wp-${i + 1}`, reveal(i))}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
