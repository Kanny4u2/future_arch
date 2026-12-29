import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { Cards, Section, ThemeLine, Actions } from "@/components/blocks/blocks";
import { SUPPORT } from "@/content/focus";
import { getPageSections, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export const metadata: Metadata = {
  title: "Support Our Mission | FutureARCH",
  description: SUPPORT.text,
};

/** Support Our Mission: enquiries only. Every text and photo is edited under WordPress → Page sections → Support Our Mission. */
export default async function DonatePage() {
  const [settings, { hero, ways, uses, enquiry, theme }] = await Promise.all([getSiteSettings(), getPageSections("donate")]);
  return (
    <>
      <SiteHeader current="/donate" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          {hero.photo && <img className="hero-bg" src={hero.photo} alt="" decoding="async" />}
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {`${hero.title} `}
                  <span className="accent">{hero.accent}</span>
                </>
              }
              description={hero.lead}
            />
          </div>
        </section>

        <Section id="ways" eyebrow={ways.eyebrow} title={ways.title} photo={ways.photo.src ? ways.photo : undefined}>
          <Cards items={ways.cards} />
          <Actions items={[ways.button]} />
        </Section>

        <section className="dn" id="give">
          <div className="container">
            <h2 className="heading-section dn-title reveal">{titleCase(uses.title)}</h2>
            <div className="dn-grid has-uses">
              <div className="dn-uses">
                {uses.items.map((u, i) => (
                  <article key={u.title + i} className={`dn-use reveal d${(i % 3) + 1}`}>
                    {u.image && <img src={u.image} alt="" loading="lazy" decoding="async" />}
                    <div className="dn-use-text">
                      <h3 className="heading-card">{titleCase(u.title)}</h3>
                      <p>{u.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              {/* enquiries only: no amounts, recurring giving or payment details until the client's banking and
                  fundraising arrangements are in place (Revision Brief, 29 Dec 2026) */}
              <div className="dn-card reveal d2">
                <h3 className="heading-card">{titleCase(enquiry.title)}</h3>
                <p className="dn-lead">{enquiry.text}</p>
                <Actions items={enquiry.actions.map((a, i) => (i === 0 ? a : { ...a, variant: "outline" as const }))} />
              </div>
            </div>
            <p className="dn-legal reveal">
              {`${enquiry.questions} `}
              <a href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a>
            </p>
          </div>
        </section>
        <ThemeLine label={theme.label}>{theme.line}</ThemeLine>
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
