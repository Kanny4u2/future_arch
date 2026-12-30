import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_REASONS } from "@/content/how-we-work";
import { SLOGAN } from "@/content/focus";
import { titleCase } from "@/lib/title-case";

type Step = { title: string; body: string; photo: string };
type Props = {
  title?: string;
  /** short bold line under the title */
  kicker?: string;
  description?: string;
  steps?: Step[];
  /** FutureARCH's original philosophy, under the four cards */
  philosophy?: boolean;
  /** one closing line under the four cards, in place of the philosophy */
  closing?: string;
  /** the philosophy line under the cards: bold first part, then the rest */
  philosophyFirst?: string;
  philosophySecond?: string;
};

/** Four photo steps on a rising line. The work page shows how FutureARCH works; the homepage shows how advice helps (ADVICE_STORY). */
export default function HowWeWork({
  title = "How We Work",
  kicker = "From Research to Policy and Practical Action",
  description = "We connect evidence, expertise and international cooperation to develop practical solutions for people, places and the planet.",
  steps = WHY_REASONS,
  philosophy = true,
  closing,
  philosophyFirst = SLOGAN.first,
  philosophySecond = SLOGAN.second,
}: Props) {
  return (
    <section className="why">
      <div className="container why-grid">
        <div className="why-intro">
          <SectionHeading align="center" title={title} kicker={kicker || undefined} description={description} />
        </div>
        {/* a rising pathway: the four steps climb like the ground line in the logo */}
        <ol className="why-path">
          <svg className="why-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100 L100 0" vectorEffect="non-scaling-stroke" />
          </svg>
          {steps.map((r, i) => (
            <li key={r.title} className="why-step reveal" style={{ "--i": i } as React.CSSProperties}>
              <span className="why-node" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <article className="why-card has-photo">
                <div className="wc-photo">
                  <img src={r.photo} alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="heading-card">{titleCase(r.title)}</h3>
                <p className="text-small">{r.body}</p>
              </article>
            </li>
          ))}
        </ol>
        {closing && <p className="why-philosophy reveal">{closing}</p>}
        {philosophy && (
          <p className="why-philosophy reveal">
            <strong>{philosophyFirst}</strong> {philosophySecond}
          </p>
        )}
      </div>
    </section>
  );
}
