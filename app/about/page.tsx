import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SiteText } from "@/components/layout/SiteContent";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import Closing from "@/components/sections/Closing";
import Countries from "@/components/sections/presence/Countries";
import Clients from "@/components/sections/clients/Clients";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getAbout, getEvents, getHomeSections, getPageSections, getSiteSettings } from "@/lib/wp";
import { Cards, Section, ThemeLine } from "@/components/blocks/blocks";
import { titleCase } from "@/lib/title-case";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("about");
}

function More({ children }: { children: ReactNode }) {
  return (
    <details className="ab-more">
      <summary>
        <span className="ab-open">
          <SiteText group="labels" name="readMore" />
        </span>
        <span className="ab-close">
          <SiteText group="labels" name="showLess" />
        </span>
      </summary>
      {children}
    </details>
  );
}

export default async function AboutPage() {
  const [about, events, home, settings, a] = await Promise.all([
    getAbout(),
    getEvents(),
    getHomeSections(),
    getSiteSettings(),
    getPageSections("about"),
  ]);
  const { intro, vision: VISION, mission: MISSION, founder } = about;
  const { qualifications: QUALIFICATIONS, research: RESEARCH } = founder;
  return (
    <>
      <SiteHeader current="/about" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          {a.hero.photo && <img className="hero-bg hero-bg-faces" src={a.hero.photo} alt="" decoding="async" />}
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {`${a.hero.title} `}
                  <span className="accent">{a.hero.accent}</span>
                </>
              }
              description={`${intro.title} ${intro.accent}`}
            />
          </div>
        </section>

        <Section
          id="people-places-planet"
          eyebrow={a.intro.eyebrow}
          title={a.intro.title}
          lead={a.intro.lead}
        >
          <div className="bp-pair">
            <div className="reveal">
              <h3>{a.intro.visionTitle}</h3>
              <p>{a.intro.visionText}</p>
            </div>
            <div className="reveal d1">
              <h3>{a.intro.missionTitle}</h3>
              <p>{a.intro.missionText}</p>
            </div>
          </div>
        </Section>

        <ThemeLine label={a.theme.label}>{a.theme.line}</ThemeLine>

        <section className="ab" id="vision">
          <div className="container">
            <div className="ab-intro">
              <SectionHeading
                align="center"
                title={
                  <>
                    {`${a.headings.wantTitle} `}
                    <span className="accent">{a.headings.wantAccent}</span>
                  </>
                }
                description={VISION.lead}
              />
            </div>
            <div className="ab-cards ab-three">
              {VISION.sections.map((v, i) => (
                <article key={v.title} className="ab-card reveal">
                  <h3 className="heading-card">{titleCase(v.title)}</h3>
                  <p className="text-body">{v.paras[0]}</p>
                  {v.paras.length > 1 && (
                    <More>
                      {v.paras.slice(1).map((t) => (
                        <p key={t} className="text-body">
                          {t}
                        </p>
                      ))}
                    </More>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ab-founder" id="founder" aria-labelledby="founder-title">
          <div className="container ab-founder-grid">
            <figure className="ab-founder-photo reveal">
              <img
                src={a.founder.photo}
                alt={intro.name}
                width="625"
                height="652"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="ab-founder-text">
              <h2 id="founder-title" className="heading-section reveal">
                {`${a.headings.founderTitle} `}
                <span className="accent">{a.headings.founderAccent}</span>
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

        <section className="ab-band" aria-label="FutureARCH at events">
          <div className="container ab-band-grid">
            {a.band.photos
              .filter((p) => p.image)
              .map((p, i) => (
              <figure key={p.image + i} className={`ab-shot reveal d${i % 4}`}>
                <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />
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
                    {`${a.headings.supportTitle} `}
                    <span className="accent">{a.headings.supportAccent}</span>
                  </>
                }
              />
            </div>
            <ol className="ab-cards">
              {MISSION.map((m, i) => {
                // short texts show in full; long ones from WordPress fold after the first sentence
                const [first, ...rest] = m.text.length > 160 ? m.text.split(/(?<=\.)\s+/) : [m.text];
                return (
                  <li key={m.title} className="ab-card reveal">
                    <h3 className="heading-card">{titleCase(m.title)}</h3>
                    <p className="text-body">{first}</p>
                    {rest.length > 0 && (
                      <More>
                        <p className="text-body">{rest.join(" ")}</p>
                      </More>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <Section
          id="contribute"
          eyebrow={a.contribute.eyebrow}
          title={a.contribute.title}
          photo={a.contribute.photo.src ? a.contribute.photo : undefined}
          photoSide="left"
        >
          <Cards items={a.contribute.cards} />
          <Cards cols={2} className="bp-more" items={a.contribute.links} />
        </Section>

        <section className="ab" id="founder-details">
          <div className="container ab-stack">
            <div className="ab-label">
              <SectionHeading
                title={
                  <>
                    {`${a.headings.detailsTitle} `}
                    <span className="accent">{a.headings.detailsAccent}</span>
                  </>
                }
                kicker={founder.credentials}
              />
            </div>
            <dl className="ab-facts">
              <div className="ab-card reveal">
                <dt className="heading-card">{a.details.qualifications}</dt>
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
                <dt className="heading-card">{a.details.experience}</dt>
                <dd>
                  <p className="text-small">{founder.experience}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">{a.details.speaking}</dt>
                <dd>
                  <p className="text-small">{founder.policy}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">{a.details.writing}</dt>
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
                <dt className="heading-card">{a.details.events}</dt>
                <dd>
                  <ul className="ab-events">
                    {events.map((e) => (
                      <li key={e.title}>
                        <span className="ab-date">{`${e.date} (${e.format === "Online" ? a.details.online : e.format})`}</span>
                        <strong>{e.title}</strong>
                        <span className="text-body">{e.text}</span>
                      </li>
                    ))}
                  </ul>
                  {founder.engagementsNote && <p className="text-small">{founder.engagementsNote}</p>}
                  <a href="/events" className="txtlink">
                    <WithArrow>{a.details.seeAll}</WithArrow>
                  </a>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">{a.details.team}</dt>
                <dd>
                  <p className="text-small">{founder.network}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">{a.details.contact}</dt>
                <dd>
                  <p className="text-body">{founder.contactText}</p>
                  <a href="/contact" className="txtlink">
                    <WithArrow>{a.details.contactButton}</WithArrow>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Countries content={a.countries} />
        <Clients content={a.partners} />

        <Closing section={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
