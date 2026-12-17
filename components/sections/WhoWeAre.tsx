import SectionHeading from "@/components/ui/SectionHeading";
import WithArrow from "@/components/ui/WithArrow";
import { cx, reveal } from "@/lib/classnames";
import { FALLBACK_HOME, type HomeContent } from "@/content/defaults";

/** Right-hand collage: one tall photo and two stacked, all from real sites and forums. */
const WHO_PHOTOS = [
  {
    src: "/images/site/man-hivis-completed-housing-street.webp",
    alt: "FutureARCH team member on a completed housing street",
    caption: "On site, UK",
  },
  {
    src: "/images/site/brick-semis-scaffolding-sunny.webp",
    alt: "New brick homes nearing completion",
    caption: "Homes nearing completion",
  },
  {
    src: "/images/theme/cop31-sign-antalya.webp",
    alt: "At the COP31 climate conference in Antalya",
    caption: "COP31, Antalya",
  },
];

/** Who we are: the intro on the left, real photos on the right. The figures live in <Figures />. */
export default function WhoWeAre({ content = FALLBACK_HOME.who }: { content?: HomeContent["who"] }) {
  return (
    <section className="who" id="about">
      <div className="container who-grid">
        <div className="who-intro">
          <SectionHeading
            title={
              <>
                {`${content.title} `}
                <span className="accent">{content.accent}</span>
              </>
            }
            description={content.text}
          />
          <a href="/about" className="txtlink reveal d3">
            <WithArrow>Read about us</WithArrow>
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
