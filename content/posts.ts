import type { Post } from "./defaults";

/**
 * Built-in blog posts, shown when WordPress has no posts yet.
 * Only facts already published elsewhere on the site are used here.
 */
const figure = (src: string, alt: string, caption: string) =>
  `<figure><img src="${src}" alt="${alt}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;

export const FALLBACK_POSTS: Post[] = [
  {
    slug: "site-notes-affordable-homes",
    title: "From the ground up: notes from a housing site",
    date: "10 December 2026",
    iso: "2026-12-10",
    excerpt:
      "Foundations, floors, scaffolding and finished streets. What a live housing site shows about delivering affordable homes that last.",
    image: {
      src: "/images/site/man-hivis-completed-housing-street.webp",
      alt: "A FutureARCH team member on a completed housing street",
    },
    html: [
      "<p>Policy papers talk about affordable housing in numbers. A building site shows it in materials, sequence and time. These notes come from a walk through a live housing site, from the first trenches to a finished street.</p>",
      "<h2>It starts below ground</h2>",
      "<p>Before a single wall goes up, the ground is opened for foundations and reinforcement. This is where much of a home's resilience is decided: how it sits on wet ground, how it handles heavy rain, and how long it will last.</p>",
      figure(
        "/images/site/foundation-groundworks-jcb-workers.webp",
        "Excavator and workers preparing foundations",
        "Groundworks and foundations",
      ),
      "<p>Ground floors follow, often built as beam-and-block slabs with air bricks for ventilation under the floor, a small detail that keeps damp out for decades.</p>",
      figure(
        "/images/site/beam-and-block-floor-air-bricks.webp",
        "Beam-and-block ground floor with air bricks",
        "A beam-and-block ground floor",
      ),
      "<h2>Walls, roofs and the long middle</h2>",
      "<p>Then come blockwork, brick and scaffolding: the long middle of a project, where quality is won or lost. Every course of brick and every roof truss is a chance to build in performance, or to lose it.</p>",
      figure(
        "/images/site/brick-semis-scaffolding-sunny.webp",
        "Brick semi-detached homes under scaffolding",
        "Homes nearing completion",
      ),
      "<h2>What it means for affordable housing</h2>",
      "<p>For low-income families, a home that stays dry, warm and safe for its whole life matters as much as its price on day one. That is the link FutureARCH works on: between the rules and finance that shape housing, and what actually gets built on site.</p>",
    ].join(""),
  },
  {
    slug: "cop31-antalya",
    title: "At COP31 in Antalya",
    date: "30 November 2026",
    iso: "2026-11-30",
    excerpt:
      "FutureARCH at the 31st UN climate conference in Antalya, Türkiye, and why housing belongs in the climate conversation.",
    image: {
      src: "/images/theme/cop31-sign-antalya.webp",
      alt: "At the COP31 sign in Antalya, Türkiye",
    },
    html: [
      "<p>In November 2026 FutureARCH was in Antalya, Türkiye, for COP31, the 31st session of the Conference of the Parties to the UN climate convention.</p>",
      figure(
        "/images/site/tulip-observation-tower.webp",
        "The Expo tower in Antalya, venue of COP31",
        "The Expo tower, at the heart of the COP31 venue",
      ),
      "<h2>Why housing belongs at a climate summit</h2>",
      "<p>Homes are where climate shocks land first. Floods, heat and water shortages hit hardest in low-income communities, where housing is often the least protected. Climate commitments only become real when they reach these homes.</p>",
      figure(
        "/images/theme/cop31-venue-hall.webp",
        "Exhibition hall inside the COP31 venue",
        "Inside the COP31 venue",
      ),
      "<h2>From commitments to homes</h2>",
      "<p>FutureARCH's work sits in that gap: turning what is agreed at summits into housing that is affordable, climate-resilient, sustainable and secure on water. Forums like COP31 are where those conversations start; the work continues on the ground.</p>",
    ].join(""),
  },
  {
    slug: "post-wuf13-global-dialogue",
    title: "From Dialogue to Action: the Post-WUF13 Baku Global Dialogue",
    date: "12 August 2026",
    iso: "2026-08-12",
    excerpt:
      "An online FutureARCH dialogue on building climate-resilient communities through housing, finance and innovation, following the World Urban Forum in Baku.",
    image: {
      src: "/images/gallery/wuf13-partners.webp",
      alt: "FutureARCH partners at the World Urban Forum",
    },
    html: [
      "<p>On 8 August 2026 FutureARCH hosted the Post-WUF13 Baku Global Dialogue online, moderated by Dr Asad Jalal Sindhu. The theme: From Dialogue to Action, building climate-resilient communities through housing, finance and innovation.</p>",
      figure(
        "/images/site/world-urban-forum-baku-podium-speaker.webp",
        "Speaking at the World Urban Forum in Baku",
        "At the World Urban Forum, Baku",
      ),
      "<h2>Carrying the forum forward</h2>",
      "<p>The dialogue followed the thirteenth World Urban Forum in Baku. Its aim was to keep the conversation going after the forum closed, and to turn shared commitments into practical steps on housing, finance and innovation.</p>",
      figure(
        "/images/gallery/global-dialogue-poster.webp",
        "Poster for the Post-WUF13 Baku Global Dialogue",
        "The dialogue programme",
      ),
      "<h2>Why dialogue matters</h2>",
      "<p>No single organisation can solve the housing and climate crises alone. Dialogues connect policymakers, researchers and communities, so that what works in one place can be adapted in another.</p>",
    ].join(""),
  },
];
