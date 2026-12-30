import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SiteText } from "@/components/layout/SiteContent";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Closing from "@/components/sections/Closing";
import FeaturedProjects from "@/components/sections/featured-projects/FeaturedProjects";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import Gallery from "@/components/sections/gallery/Gallery";
import MobileStory from "@/components/sections/MobileStory";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/effects/RevealOnScroll";
import { CATEGORY_ICONS } from "@/components/icons/services";
import { cx, reveal } from "@/lib/classnames";
import { getHomeSections, getPageSections, getSiteSettings, getThemes } from "@/lib/wp";
import { titleCase } from "@/lib/title-case";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("work");
}

export default async function WorkPage() {
  const [themes, home, settings, { hero, story, howWeWork: how, projects, gallery }] = await Promise.all([
    getThemes(),
    getHomeSections(),
    getSiteSettings(),
    getPageSections("work"),
  ]);
  return (
    <>
      <SiteHeader current="/work" />
      <main id="main">
        <section className="work-hero has-photo on-dark">
          {hero.photo && <img className="hero-bg" src={hero.photo} alt="" decoding="async" />}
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

        <MobileStory content={story} />

        <section className="work">
          <div className="container work-grid">
            {themes.map((t, i) =>
              t.dark ? (
                <article key={t.title} id={t.anchor} className={cx("work-card work-finance on-dark", reveal(i % 3))}>
                  <div className="work-photo">
                    <img
                      src="/images/site/plot-3-house-for-sale.webp"
                      alt="A newly built house with a For sale sign"
                      loading="lazy"
                      width="1600"
                      height="1200"
                    />
                  </div>
                  <div className="work-body">
                    <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
                    <h2 className="heading-card">{titleCase(t.title)}</h2>
                    {t.text && <p className="text-body">{t.text}</p>}
                    <details className="ab-more">
                      <summary>
                        <span className="ab-open">
                          <SiteText group="labels" name="seeDetails" />
                        </span>
                        <span className="ab-close">
          <SiteText group="labels" name="showLess" />
        </span>
                      </summary>
                      <ul className="work-list">
                        {t.focusAreas.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </article>
              ) : (
                <article key={t.title} id={t.anchor} className={cx("work-card", reveal(i % 3))}>
                  {t.image && (
                    <div className="work-photo">
                      <img src={t.image.src} alt={t.image.alt} loading="lazy" width="1600" height="1000" />
                    </div>
                  )}
                  <div className="work-body">
                    <span className="cat-ic">{CATEGORY_ICONS[t.icon]}</span>
                    <h2 className="heading-card">{titleCase(t.title)}</h2>
                    {t.text && <p className="text-body">{t.text}</p>}
                    <details className="ab-more">
                      <summary>
                        <span className="ab-open">
                          <SiteText group="labels" name="seeDetails" />
                        </span>
                        <span className="ab-close">
          <SiteText group="labels" name="showLess" />
        </span>
                      </summary>
                      <ul className="work-list">
                        {t.focusAreas.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <HowWeWork
          title={how.title}
          kicker={how.kicker}
          description={how.description}
          steps={how.steps}
          philosophyFirst={how.philosophyFirst}
          philosophySecond={how.philosophySecond}
        />
        <FeaturedProjects content={projects} />
        <Gallery content={gallery} />

        <Closing section={home.closing} />
      </main>
      <SiteFooter settings={settings} />
      <RevealOnScroll />
    </>
  );
}
