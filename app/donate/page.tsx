import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { Cards, Section, ThemeLine, Actions } from "@/components/blocks/blocks";
import { SUPPORT, THEME_LINE } from "@/content/focus";
import { getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export const metadata: Metadata = {
  title: "Support Our Mission | FutureARCH",
  description: SUPPORT.text,
};

/** How support is used: only uses already stated on the site. FutureARCH is not a registered charity. */
const USES = [
  {
    title: "Research and advice",
    text: "We research how homes can withstand floods, heat and drought, and publish what we learn. We do not build homes or provide loans.",
    img: "/images/donate/flood-rescue.webp",
  },
  {
    title: "Global dialogue and events",
    text: "Convening policymakers, academics and professionals to examine affordable housing and climate resilience.",
    img: "/images/gallery/wuf13-partners.webp",
  },
  {
    title: "Education and training",
    text: "Developing the proposed 2027 international summer school and specialist training for professionals.",
    img: "/images/gallery/working-session.webp",
  },
];

export default async function DonatePage() {
  const settings = await getSiteSettings();
  return (
    <>
      <SiteHeader current="/donate" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg" src="/images/donate/morpeth-flood.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {"Support Our "}
                  <span className="accent">Mission</span>
                </>
              }
              description={SUPPORT.text}
            />
          </div>
        </section>

        <Section
          id="ways"
          eyebrow="Ways to support"
          title="Funding, sponsorship and collaboration"
          photo={{ src: "/images/site/plot-3-house-for-sale.webp", alt: "A newly built brick family home" }}
        >
          <Cards
            items={[
              {
                title: "Funding",
                text: "Support research towards affordable housing, environmental protection and resilient communities.",
                href: "/contact?topic=support",
                cta: "Discuss funding",
              },
              {
                title: "Sponsorship",
                text: "Sponsor a global dialogue, an event or the proposed 2027 summer school.",
                href: "/contact?topic=support",
                cta: "Discuss sponsorship",
              },
              {
                title: "Institutional collaboration",
                text: "Work with us on a specific research or policy question, with shared objectives.",
                href: "/work-with-us",
                cta: "Work with us",
              },
            ]}
          />
          <Actions items={[{ label: "Support Our Initiatives", href: "/contact?topic=support" }]} />
        </Section>

        <section className="dn" id="give">
          <div className="container">
            <h2 className="heading-section dn-title reveal">How support is used</h2>
            <div className="dn-grid has-uses">
              <div className="dn-uses">
                {USES.map((u, i) => (
                  <article key={u.title} className={`dn-use reveal d${i + 1}`}>
                    <img src={u.img} alt="" loading="lazy" decoding="async" />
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
                <h3 className="heading-card">{titleCase("Make a Support Enquiry")}</h3>
                <p className="dn-lead">
                  Funding, sponsorship and institutional collaboration are arranged by enquiry. Tell us how you would
                  like to support our work and we will be in touch to discuss it.
                </p>
                <Actions
                  items={[
                    { label: "Enquire About Funding or Sponsorship", href: "/contact?topic=support" },
                    { label: "Discuss Institutional Collaboration", href: "/contact?topic=working-together", variant: "outline" },
                  ]}
                />
              </div>
            </div>
            <p className="dn-legal reveal">
              {"Questions? "}
              <a href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a>
            </p>
          </div>
        </section>
        <ThemeLine>{THEME_LINE}</ThemeLine>
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
