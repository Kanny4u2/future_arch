import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import Closing from "@/components/sections/Closing";
import WithArrow from "@/components/ui/WithArrow";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import {
  CONTACT_TEXT,
  ENGAGEMENTS,
  ENGAGEMENTS_NOTE,
  EXPERIENCE,
  FOUNDER,
  FOUNDER_CREDENTIALS,
  MISSION,
  VISION,
  NETWORK,
  POLICY,
  QUALIFICATIONS,
  RESEARCH,
} from "@/content/about";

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

export default function AboutPage() {
  return (
    <>
      <SiteHeader current="/about" />
      <main id="main">
        <section className="story">
          <div className="container story-grid">
            <figure className="story-card reveal">
              <img
                className="story-photo"
                src="/images/founder-strategist.webp"
                alt="Dr Asad Jalal Sindhu"
                width="800"
                height="1000"
                decoding="async"
              />
              <figcaption>
                <strong>{FOUNDER.name}</strong>
                <span>{FOUNDER.role}</span>
              </figcaption>
            </figure>
            <div className="story-text">
              <p className="story-eyebrow reveal">About us</p>
              <h1 className="story-title reveal d1">
                {"One question. "}
                <span className="accent">How resilient housing gets delivered in practice.</span>
              </h1>
              <p className="reveal d2">{FOUNDER.intro}</p>
              <h2 className="story-sub reveal d2">Profile</h2>
              <p className="reveal d2">{FOUNDER.profile}</p>
            </div>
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
          <div className="container ab-row">
            <div className="ab-label">
              <SectionHeading
                title={
                  <>
                    {"Founder & "}
                    <span className="accent">Chair</span>
                  </>
                }
                kicker={FOUNDER_CREDENTIALS}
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
                  <p className="text-small">{QUALIFICATIONS.note}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Professional experience</dt>
                <dd>
                  <p className="text-small">{EXPERIENCE}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Policy contributions</dt>
                <dd>
                  <p className="text-small">{POLICY}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Research and publications</dt>
                <dd>
                  <p className="text-body">{RESEARCH.intro}</p>
                  <p className="ab-pub">{RESEARCH.publications[0]}</p>
                  <p className="text-small">{RESEARCH.note}</p>
                </dd>
              </div>
              <div className="ab-card ab-wide reveal">
                <dt className="heading-card">International engagements</dt>
                <dd>
                  <ul className="ab-events">
                    {ENGAGEMENTS.map((e) => (
                      <li key={e.event}>
                        <span className="ab-date">{e.date}</span>
                        <strong>{e.event}</strong>
                        <span className="text-body">{e.text}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-small">{ENGAGEMENTS_NOTE}</p>
                  <a href="/events" className="txtlink">
                    <WithArrow>See event records</WithArrow>
                  </a>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Leadership and advisory network</dt>
                <dd>
                  <p className="text-small">{NETWORK}</p>
                </dd>
              </div>
              <div className="ab-card reveal">
                <dt className="heading-card">Contact</dt>
                <dd>
                  <p className="text-body">{CONTACT_TEXT}</p>
                  <a href="/contact" className="txtlink">
                    <WithArrow>Contact FutureARCH</WithArrow>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Closing />
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </>
  );
}
