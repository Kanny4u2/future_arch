import { GlobeIcon, MailIcon } from "@/components/icons/ui";
import { SOCIAL_ICONS } from "@/components/icons/social";
import { cx, reveal } from "@/lib/classnames";
import { telHref } from "@/lib/maps";
import type { Link } from "@/content/types";
import { CONTACT, COPYRIGHT, FOOTER_COMPANY, FOOTER_RESOURCES, FOOTER_SERVICES, SOCIAL_LINKS } from "@/content/site";

const COLUMNS: { title: string; links: Link[] }[] = [
  { title: "About", links: FOOTER_COMPANY },
  { title: "Work", links: FOOTER_SERVICES },
  { title: "Engage", links: FOOTER_RESOURCES },
];

/** Brand and contact, three link columns, then copyright, privacy and back-to-top. */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="foot-brand reveal">
            <a className="logo" href="/" aria-label="FutureARCH home">
              <img
                decoding="async"
                className="logo-img"
                src="/images/futurearch-logo-light.svg"
                alt="FutureARCH"
                width="332"
                height="98"
              />
            </a>
            <p className="foot-about">
              Research, policy and practice for resilient housing and sustainable communities.
            </p>
            {SOCIAL_LINKS.length > 0 && (
              <div className="socials">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
                    {SOCIAL_ICONS[s.icon]}
                  </a>
                ))}
              </div>
            )}
          </div>

          {COLUMNS.map((c, i) => (
            <nav key={c.title} className={cx("foot-col", reveal(i + 1))} aria-label={c.title}>
              <h5>{c.title}</h5>
              {c.links.map((l) => (
                <a key={l.href} className="fl" href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          ))}

          <div className="foot-col foot-contact reveal d4">
            <h5>Contact</h5>
            <a className="fl ic-line" href={`mailto:${CONTACT.email}`}>
              <MailIcon />
              {CONTACT.email}
            </a>
            <a className="fl ic-line" href={CONTACT.website.href} target="_blank" rel="noopener">
              <GlobeIcon />
              {CONTACT.website.label}
            </a>
            {CONTACT.phones.map((p) => (
              <a key={p.country} className="fl fl-phone" href={telHref(p.number)}>
                <span className="ph-c">{p.country}</span>
                <span className="ph-n">{p.number}</span>
              </a>
            ))}
            <address className="foot-address">{CONTACT.address}</address>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="foot-copy">{COPYRIGHT}</span>
          <div className="foot-legal">
            <a href="/privacy.html">Privacy Notice</a>
            <a className="to-top" href="#top">
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
