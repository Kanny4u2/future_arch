import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { getPrivacy, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export const metadata: Metadata = {
  title: "Privacy Notice | FutureARCH",
  description: "How FutureARCH handles the information you send us.",
};

export default async function PrivacyPage() {
  const [privacy, settings] = await Promise.all([getPrivacy(), getSiteSettings()]);
  const CONTACT = settings.contact;
  return (
    <>
      <SiteHeader current="/privacy" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg" src="/images/site/aerial-site-overview-triconnex-van.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {"Privacy "}
                  <span className="accent">notice</span>
                </>
              }
              description={`Last updated ${privacy.updated}.`}
            />
          </div>
        </section>
        <section className="privacy">
          <div className="container privacy-body">
            {privacy.html ? (
              // written by FutureARCH editors in WordPress
              <div className="prose" dangerouslySetInnerHTML={{ __html: privacy.html }} />
            ) : (
              privacy.sections.map((s) => (
                <div key={s.title} className="reveal">
                  <h2 className="heading-card">{titleCase(s.title)}</h2>
                  {s.paras.map((p) => (
                    <p key={p} className="text-body">
                      {p}
                    </p>
                  ))}
                </div>
              ))
            )}
            <div className="reveal">
              <h2 className="heading-card">Contact</h2>
              <p className="text-body">
                Questions about this notice can be sent to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
