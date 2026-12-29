import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { cx, reveal } from "@/lib/classnames";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

/** Right-hand collage: one tall photo and two stacked, all from real forums and meetings. */
const WHO_PHOTOS = [
  { src: "/images/gallery/working-session.webp", alt: "People in a working session around a meeting table", caption: "Working session" },
  { src: "/images/theme/cop31-venue-hall.webp", alt: "Inside the COP31 venue in Antalya", caption: "COP31, Antalya" },
  { src: "/images/gallery/wuf13-delegation.webp", alt: "FutureARCH delegation at the World Urban Forum", caption: "World Urban Forum" },
];

/** Who we are: the intro on the left, real photos on the right. The figures live in <Figures />. */
export default function WhoWeAre({ content = FALLBACK_HOME.who }: { content?: HomeContent["who"] }) {
  return (
    <section className="who" id="about">
      <div className="container who-grid">
        <div className="who-intro">
          <SectionHeading
            eyebrow={`${content.title} ${content.accent}`}
            title={content.heading}
            description={content.text}
          />
          <dl className="who-facts reveal d2">
            <div>
              <dt>Started</dt>
              <dd>London, 2022</dd>
            </div>
            <div>
              <dt>We support</dt>
              <dd>Governments, councils and NGOs</dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>Horsham, West Sussex, UK</dd>
            </div>
          </dl>
          <a href="/about" className="txtlink reveal d3">
            <WithArrow>More about us</WithArrow>
          </a>
        </div>
        <div className="who-collage">
          {WHO_PHOTOS.map((p, i) => (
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
