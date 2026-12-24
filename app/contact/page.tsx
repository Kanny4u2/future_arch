import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContactForm from "@/components/sections/ContactForm";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { telHref } from "@/lib/maps";
import { getSiteSettings } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Contact | FutureARCH",
  description: "Get a free consultation with FutureARCH. Email, call or send a message.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const CONTACT = settings.contact;
  return (
    <>
      <SiteHeader current="/contact" />
      <main id="main">
        <section className="contact has-photo" id="get-involved">
          <img className="contact-bg" src="/images/site/brick-semis-scaffolding-sunny.webp" alt="" decoding="async" />
          <div className="contact-shade" aria-hidden="true" />
          <div className="container">
            <div className="contact-panel reveal">
              <aside className="contact-info">
                <h1>Start a conversation</h1>
                <p>
                  Tell us about your research, policy or professional interest, or ask for a free consultation. We’ll
                  reply as soon as we can.
                </p>
                <dl>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </dd>
                  </div>
                  {CONTACT.phones.map((p) => (
                    <div key={p.country}>
                      <dt>Phone</dt>
                      <dd>
                        <a href={telHref(p.number)}>{p.number}</a>
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt>Office</dt>
                    <dd>{CONTACT.address}</dd>
                  </div>
                </dl>
              </aside>
              <div className="contact-form">
                <ContactForm email={CONTACT.email} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
