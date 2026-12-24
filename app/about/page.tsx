import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import Closing from "@/components/sections/Closing";
import Countries from "@/components/sections/presence/Countries";
import Clients from "@/components/sections/clients/Clients";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getAbout, getEvents, getHome, getSiteSettings } from "@/lib/wp";
import { Cards, Section, ThemeLine } from "@/components/blocks/blocks";
import { THEME_LINE } from "@/content/focus";

export const metadata: Metadata = {
  title: "About Us | FutureARCH",
  description:
    "People, places and planet. FutureARCH is a UK-based initiative connecting research, policy and international cooperation for sustainable human settlements.",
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
          <img className="hero-bg hero-bg-faces" src="/images/gallery/wuf13-partners.webp" alt="" decoding="async" />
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

        <Section
          id="people-places-planet"
          eyebrow="People, places and planet"
          title="Research, policy and international cooperation"
          lead="FutureARCH is a UK-based initiative connecting research, policy and international cooperation for sustainable human settlements."
        >
          <div className="bp-pair">
            <div className="reveal">
              <h3>Our vision</h3>
              <p>
                Safe, adequate and affordable homes within resilient communities and a protected natural environment.
              </p>
            </div>
            <div className="reveal d1">
              <h3>Our mission</h3>
              <p>Connect seven research pillars through a practical research-to-delivery method.</p>
            </div>
          </div>
        </Section>

        <ThemeLine>{THEME_LINE}</ThemeLine>

        <section className="ab" id="vision">
          <div className="container">
            <div className="ab-intro">
              <SectionHeading
                align="center"
                title={
                  <>
                    {"What we "}
                    <span className="accent">want</span>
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
                src="/images/founder-portrait.webp"
                alt={intro.name}
                width="625"
                height="652"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="ab-founder-text">
              <h2 id="founder-title" className="heading-section reveal">
                {"Who runs "}
                <span className="accent">FutureARCH</span>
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
            {[
              {
                src: "/images/gallery/working-session.webp",
                alt: "People in a working session around a meeting table",
                caption: "Working session",
              },
              {
                src: "/images/gallery/wuf13-delegation.webp",
                alt: "FutureARCH delegation at the World Urban Forum",
                caption: "World Urban Forum, Baku",
              },
              { src: "/images/theme/cop31-venue-hall.webp", alt: "Inside the COP31 venue", caption: "Inside COP31" },
              {
                src: "/images/theme/cop31-expo-tower.webp",
                alt: "The Expo tower at the COP31 venue in Antalya",
                caption: "COP31, Antalya",
              },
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
                    {"How we "}
                    <span className="accent">help</span>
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
                    <span className="ab-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="heading-card">{m.title}</h3>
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
          eyebrow="What we contribute"
          title="Research, policy and cooperation"
          photo={{
            src: "/images/theme/group-photo-unlabelled.webp",
            alt: "A large group of delegates together outside a conference venue",
          }}
          photoSide="left"
        >
          <Cards
            items={[
              { title: "Research", text: "Evidence and comparative learning" },
              { title: "Policy", text: "Recommendations decision-makers can use" },
              { title: "Cooperation", text: "Expert dialogue and practical exploration" },
            ]}
          />
          <Cards
            cols={2}
            className="bp-more"
            items={[
              {
                title: "Our approach",
                text: "Know the problem. Find the solution. Implement it. Six stages connect evidence to practical action.",
                href: "/our-approach",
                cta: "Our approach",
              },
              {
                title: "Leadership & governance",
                text: "Expertise with accountability: research, professional practice and public-policy experience.",
                href: "/about/leadership",
                cta: "Leadership & governance",
              },
            ]}
          />
        </Section>

        <section className="ab" id="founder-details">
          <div className="container ab-stack">
            <div className="ab-label">
              <SectionHeading
                title={
                  <>
                    {"More about "}
                    <span className="accent">Dr Sindhu</span>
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
                <dt className="heading-card">Work experience</dt>
                <dd>
                  <p className="text-small">{founder.experience}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Public speaking</dt>
                <dd>
                  <p className="text-small">{founder.policy}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Writing</dt>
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
                <dt className="heading-card">Events we have been part of</dt>
                <dd>
                  <ul className="ab-events">
                    {events.map((e) => (
                      <li key={e.title}>
                        <span className="ab-date">{`${e.date} (${e.format === "Online" ? "online" : e.format})`}</span>
                        <strong>{e.title}</strong>
                        <span className="text-body">{e.text}</span>
                      </li>
                    ))}
                  </ul>
                  {founder.engagementsNote && <p className="text-small">{founder.engagementsNote}</p>}
                  <a href="/events" className="txtlink">
                    <WithArrow>See all events</WithArrow>
                  </a>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Our team</dt>
                <dd>
                  <p className="text-small">{founder.network}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Contact</dt>
                <dd>
                  <p className="text-body">{founder.contactText}</p>
                  <a href="/contact" className="txtlink">
                    <WithArrow>Get a free consultation</WithArrow>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Countries />
        <Clients />

        <Closing content={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
