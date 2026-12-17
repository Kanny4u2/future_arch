import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import Closing from "@/components/sections/Closing";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getAbout, getEvents, getHome, getSiteSettings } from "@/lib/wp";

export const metadata: Metadata = {
  title: "About Us — FutureARCH",
  description: "Dr Asad Jalal Sindhu, Founder and Chair of FutureARCH.",
};

function More({ children }: { children: ReactNode }) {
  return (
    <details className="ab-more">
      <summary>
        <span className="ab-open">Read more</span>
        <span className="ab-close">Show less</span>
      </summary>
      {children}
    </details>
  );
}

export default async function AboutPage() {
  const [about, events, home, settings] = await Promise.all([getAbout(), getEvents(), getHome(), getSiteSettings()]);
  const { intro, vision: VISION, mission: MISSION, founder } = about;
  const { qualifications: QUALIFICATIONS, research: RESEARCH } = founder;
  return (
    <>
      <SiteHeader current="/about" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg" src="/images/site/detached-house-rear-excavator-muddy-plot.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {"About "}
                  <span className="accent">FutureARCH</span>
                </>
              }
              description={`${intro.title} ${intro.accent}`}
            />
          </div>
        </section>

        <section className="ab" id="vision">
          <div className="container">
            <div className="ab-intro">
              <SectionHeading
                align="center"
                title={
                  <>
                    {"Our "}
                    <span className="accent">vision</span>
                  </>
                }
                description={VISION.lead}
              />
            </div>
            <div className="ab-cards ab-three">
              {VISION.sections.map((v, i) => (
                <article key={v.title} className="ab-card reveal">
                  <span className="ab-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="heading-card">{v.title}</h3>
                  <p className="text-body">{v.paras[0]}</p>
                  <More>
                    {v.paras.slice(1).map((t) => (
                      <p key={t} className="text-body">
                        {t}
                      </p>
                    ))}
                  </More>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ab-founder" id="founder" aria-labelledby="founder-title">
          <div className="container ab-founder-grid">
            <figure className="ab-founder-photo reveal">
              <img src="/images/founder-portrait.webp" alt={intro.name} width="625" height="652" loading="lazy" decoding="async" />
            </figure>
            <div className="ab-founder-text">
              <h2 id="founder-title" className="heading-section reveal">
                {"About the "}
                <span className="accent">founder</span>
              </h2>
              <p className="ab-founder-name reveal d1">
                <strong>{intro.name}</strong>
                <span>{intro.role}</span>
              </p>
              <p className="text-lead reveal d2">{intro.intro}</p>
              <p className="text-lead reveal d2">{intro.profile}</p>
            </div>
          </div>
        </section>

        <section className="ab-band" aria-label="FutureARCH on site">
          <div className="container ab-band-grid">
            {[
              { src: "/images/site/man-hivis-completed-housing-street.webp", alt: "FutureARCH team member on a completed housing street", caption: "Completed homes" },
              { src: "/images/site/foundation-groundworks-jcb-workers.webp", alt: "Groundworks and foundations on a housing site", caption: "Foundations" },
              { src: "/images/site/tile-hung-gable-scaffold-trees.webp", alt: "A new home under scaffolding", caption: "Under construction" },
              { src: "/images/site/house-row-timber-door-canopies-roller.webp", alt: "A row of new homes taking shape", caption: "New streets" },
            ].map((p, i) => (
              <figure key={p.src} className={`ab-shot reveal d${i}`}>
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="ab ab-tint" id="mission">
          <div className="container">
            <div className="ab-intro">
              <SectionHeading
                align="center"
                title={
                  <>
                    {"Our "}
                    <span className="accent">mission</span>
                  </>
                }
              />
            </div>
            <ol className="ab-cards">
              {MISSION.map((m, i) => {
                const [first, ...rest] = m.text.split(/(?<=\.)\s+/);
                return (
                  <li key={m.title} className="ab-card reveal">
                    <span className="ab-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="heading-card">{m.title}</h3>
                    <p className="text-body">{first}</p>
                    <More>
                      <p className="text-body">{rest.join(" ")}</p>
                    </More>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="ab" id="founder">
          <div className="container ab-stack">
            <div className="ab-label">
              <SectionHeading
                title={
                  <>
                    {"Founder & "}
                    <span className="accent">Chair</span>
                  </>
                }
                kicker={founder.credentials}
              />
            </div>
            <dl className="ab-facts">
              <div className="ab-card reveal">
                <dt className="heading-card">Qualifications</dt>
                <dd>
                  <ul className="ab-chips">
                    {QUALIFICATIONS.items.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                  {QUALIFICATIONS.note && <p className="text-small">{QUALIFICATIONS.note}</p>}
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Professional experience</dt>
                <dd>
                  <p className="text-small">{founder.experience}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Policy contributions</dt>
                <dd>
                  <p className="text-small">{founder.policy}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Research and publications</dt>
                <dd>
                  <p className="text-body">{RESEARCH.intro}</p>
                  {RESEARCH.publications.map((p) => (
                    <p key={p} className="ab-pub">
                      {p}
                    </p>
                  ))}
                  {RESEARCH.note && <p className="text-small">{RESEARCH.note}</p>}
                </dd>
              </div>
              <div className="ab-card ab-wide reveal">
                <dt className="heading-card">International engagements</dt>
                <dd>
                  <ul className="ab-events">
                    {events.map((e) => (
                      <li key={e.title}>
                        <span className="ab-date">{`${e.date} (${e.format.toLowerCase()})`}</span>
                        <strong>{e.title}</strong>
                        <span className="text-body">
                          {[e.role && `${e.role}:`, e.text, e.host].filter(Boolean).join(" ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {founder.engagementsNote && <p className="text-small">{founder.engagementsNote}</p>}
                  <a href="/events" className="txtlink">
                    <WithArrow>See event records</WithArrow>
                  </a>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Leadership and advisory network</dt>
                <dd>
                  <p className="text-small">{founder.network}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Contact</dt>
                <dd>
                  <p className="text-body">{founder.contactText}</p>
                  <a href="/contact" className="txtlink">
                    <WithArrow>Contact FutureARCH</WithArrow>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Closing content={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
