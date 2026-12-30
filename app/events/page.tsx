import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Aiser from "@/components/sections/aiser/Aiser";
import Closing from "@/components/sections/Closing";
import EngagementGallery from "@/components/sections/EngagementGallery";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { cx, reveal } from "@/lib/classnames";
import { getEvents, getHomeSections, getPageSections, getSiteSettings } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("events");
}

const EVENT_PHOTOS = ["/images/gallery/working-session.webp", "/images/gallery/wuf13-partners.webp"];

const TODAY = new Date().toISOString().slice(0, 10);

export default async function EventsPage() {
  const [EVENTS, home, settings, { hero, pastLabel, record }, { gallery }] = await Promise.all([
    getEvents(),
    getHomeSections(),
    getSiteSettings(),
    getPageSections("events"),
    getPageSections("visits"),
  ]);
  return (
    <>
      <SiteHeader current="/events" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          {hero.photo && <img className="hero-bg hero-bg-faces" src={hero.photo} alt="" decoding="async" />}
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

        <section className="events">
          <div className="container">
            <ol className="events-list">
              {EVENTS.map((e, i) => {
                const [day, ...rest] = /^\d/.test(e.date) ? e.date.split(" ") : ["", ...e.date.split(" ")];
                return (
                  <li key={e.title} className={cx("event-card has-photo", reveal(i))}>
                    <div className="event-photo">
                      <img
                        src={e.image ?? EVENT_PHOTOS[i % EVENT_PHOTOS.length]}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="event-date" aria-label={e.date}>
                      {day && <span className={cx("event-day", day.length > 2 && "is-range")}>{day}</span>}
                      <span className="event-month">{rest[0]}</span>
                      <span className="event-month">{rest[1]}</span>
                    </div>
                    <div className="event-body">
                      <span className="event-meta">{`${e.format} · ${e.iso < TODAY ? pastLabel.past : pastLabel.upcoming}`}</span>
                      <h2 className="heading-card">{titleCase(e.title)}</h2>
                      {e.role && <p className="event-role">{e.role}</p>}
                      <p className="text-body">{e.text}</p>
                      {e.host && <p className="text-small">{e.host}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
        <EngagementGallery content={gallery} />
        <Aiser content={record} />
        <Closing section={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
