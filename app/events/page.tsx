import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { cx, reveal } from "@/lib/classnames";
import { getEvents, getHome, getSiteSettings } from "@/lib/wp";

export const metadata: Metadata = {
  title: "Events — FutureARCH",
  description: "FutureARCH dialogues, forums and keynotes on resilient housing and sustainable communities.",
};

const EVENT_PHOTOS = ["/images/gallery/working-session.webp", "/images/site/world-urban-forum-baku-podium-speaker.webp"];

const TODAY = new Date().toISOString().slice(0, 10);

export default async function EventsPage() {
  const [EVENTS, home, settings] = await Promise.all([getEvents(), getHome(), getSiteSettings()]);
  return (
    <>
      <SiteHeader current="/events" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          <img className="hero-bg hero-bg-top" src="/images/site/world-urban-forum-baku-podium-speaker.webp" alt="" decoding="async" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container">
            <SectionHeading
              as="h1"
              size="display"
              tone="dark"
              title={
                <>
                  {"FutureARCH "}
                  <span className="accent">events</span>
                </>
              }
              description="Dialogues, forums and keynotes where housing, finance and climate action meet."
            />
          </div>
        </section>

        <section className="events">
          <div className="container">
            <ol className="events-list">
              {EVENTS.map((e, i) => {
                const [day, ...rest] = e.date.split(" ");
                return (
                  <li key={e.title} className={cx("event-card has-photo", reveal(i))}>
                    <div className="event-photo">
                      <img src={EVENT_PHOTOS[i % EVENT_PHOTOS.length]} alt="" loading="lazy" decoding="async" />
                    </div>
                    <div className="event-date" aria-label={e.date}>
                      <span className="event-day">{day}</span>
                      <span className="event-month">{rest[0]}</span>
                      <span className="event-month">{rest[1]}</span>
                    </div>
                    <div className="event-body">
                      <span className="event-meta">{`${e.format} · ${e.iso < TODAY ? "Past event" : "Upcoming"}`}</span>
                      <h2 className="heading-card">{e.title}</h2>
                      <p className="event-role">{e.role}</p>
                      <p className="text-body">{e.text}</p>
                      {e.host && <p className="text-small">{e.host}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
        <Closing content={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
