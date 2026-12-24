import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import DonateForm from "@/components/sections/DonateForm";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { GIVING } from "@/content/site";
import { Cards, Section, ThemeLine, Actions } from "@/components/blocks/blocks";
import { SUPPORT, THEME_LINE } from "@/content/focus";
import { getSiteSettings } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Support Our Mission | FutureARCH",
  description: SUPPORT.text,
};

const USES = [
  {
    title: "Research and advice",
    text: "We study how homes can cope with floods, heat and drought, and share what we learn. We do not build homes.",
    img: "/images/donate/flood-rescue.webp",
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
          <Actions items={[{ label: "Contact us", href: "/contact?topic=support" }]} />
        </Section>

        <section className="dn" id="give">
          <div className="container">
            <h2 className="heading-section dn-title reveal">What your money helps with</h2>
            <div className="dn-grid">
              {USES.map((u, i) => (
                <article key={u.title} className={`dn-use reveal d${i + 1}`}>
                  <img src={u.img} alt="" loading="lazy" decoding="async" />
                  <div className="dn-use-text">
                    <h3 className="heading-card">{u.title}</h3>
                    <p>{u.text}</p>
                  </div>
                </article>
              ))}
              <div className="dn-card reveal d2">
                <h3 className="heading-card">Make a donation</h3>
                <p className="dn-lead">You can give £1 or more.</p>
                <DonateForm email={settings.contact.email} donateUrl={GIVING.donateUrl} />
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
