import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import DonateForm from "@/components/sections/DonateForm";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { CHARITY } from "@/content/site";
import { getSiteSettings } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Donate | FutureARCH",
  description: "FutureARCH is a charity. Your gift helps us study safer homes and give advice on them.",
};

const USES = [
  { title: "Research and advice", text: "We study how homes can cope with floods, heat and drought, and share what we learn. We do not build homes.", img: "/images/donate/flood-rescue.webp" },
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
                  {"Donate to "}
                  <span className="accent">FutureARCH</span>
                </>
              }
              description={CHARITY.statement}
            />
          </div>
        </section>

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
                <DonateForm email={settings.contact.email} donateUrl={CHARITY.donateUrl} />
              </div>
            </div>
            <p className="dn-legal reveal">
              FutureARCH is a charity{CHARITY.number ? ` (no. ${CHARITY.number})` : ""}. Questions?{" "}
              <a href={`mailto:${settings.contact.email}`}>{settings.contact.email}</a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
