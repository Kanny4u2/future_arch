import { MailIcon, PhoneIcon } from "@/components/icons/ui";
import Logo from "@/components/ui/Logo";
import { SOCIAL_ICONS } from "@/components/icons/social";
import { cx, reveal } from "@/lib/classnames";
import { telHref } from "@/lib/maps";
import { CHARITY, FOOTER_COLUMNS } from "@/content/site";
import { SUPPORT, THEME_LINE } from "@/content/focus";
import { FALLBACK_SITE, type SiteSettings } from "@/content/defaults";

/** Brand and theme line, the link columns, contact, then copyright and privacy (back to top is the floating button). */
export default function SiteFooter({ settings = FALLBACK_SITE }: { settings?: SiteSettings }) {
  const { contact: CONTACT, social: SOCIAL_LINKS, copyright: COPYRIGHT } = settings;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="foot-brand reveal">
            <a className="logo" href="/" aria-label="FutureARCH home">
              <Logo className="logo-lg" />
            </a>
            <p className="foot-about">{settings.footerAbout}</p>
            <p className="foot-charity">
              {CHARITY.statement}
              {CHARITY.number && ` Registered charity no. ${CHARITY.number}.`} <a href="/donate">{SUPPORT.label}</a>
            </p>
            <p className="foot-charity">
              {THEME_LINE}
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

          {FOOTER_COLUMNS.map((c, i) => (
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
            {CONTACT.phones.map((p) => (
              <a key={p.country} className="fl ic-line fl-phone" href={telHref(p.number)}>
                <PhoneIcon />
                <span className="ph-n">{p.number}</span>
              </a>
            ))}
            <address className="foot-address">{CONTACT.address}</address>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="foot-copy">{COPYRIGHT}</span>
          <div className="foot-legal">
            <a href="/privacy">Privacy Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
