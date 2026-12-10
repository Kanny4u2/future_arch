import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { CONTACT } from "@/content/site";
import { PRIVACY_UPDATED, PRIVACY_SECTIONS } from "@/content/privacy";

export const metadata: Metadata = {
  title: "Privacy Notice — FutureARCH",
  description: "How FutureARCH handles the information you send us.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader current="/privacy" />
      <main id="main">
        <section className="work-hero on-dark">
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
              description={`Last updated ${PRIVACY_UPDATED}.`}
            />
          </div>
        </section>
        <section className="privacy">
          <div className="container privacy-body">
            {PRIVACY_SECTIONS.map((s) => (
              <div key={s.title} className="reveal">
                <h2 className="heading-card">{s.title}</h2>
                {s.paras.map((p) => (
                  <p key={p} className="text-body">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            <div className="reveal">
              <h2 className="heading-card">Contact</h2>
              <p className="text-body">
                Questions about this notice can be sent to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </>
  );
}
