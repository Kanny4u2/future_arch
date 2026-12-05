/** "Our work, in pictures": auto-scrolling gallery. Images live in public/images/gallery/. */

export type GalleryCategory = "Forums" | "Dialogues";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
  /** posters keep their headline in view when cropped */
  focus?: "top" | "center";
};

export const GALLERY: GalleryItem[] = [
  {
    src: "/images/gallery/wuf13-delegation.webp",
    alt: "FutureARCH delegation standing in front of the World Urban Forum stand",
    caption: "FutureARCH at the World Urban Forum",
    category: "Forums",
    width: 1372,
    height: 919,
  },
  {
    src: "/images/gallery/global-dialogue-poster.webp",
    alt: "Poster for the Post-WUF13 Baku Global Dialogue, From Dialogue to Action, on 8 August 2026",
    caption: "Post-WUF13 Baku Global Dialogue",
    category: "Dialogues",
    width: 777,
    height: 1100,
    focus: "top",
  },
  {
    src: "/images/gallery/working-session.webp",
    alt: "Practitioners in a working session around a meeting table",
    caption: "Practitioners in discussion",
    category: "Forums",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/gallery/world-cities-day-poster.webp",
    alt: "Poster for the World Cities Day 2026 online dialogue, Algorithms and Adaptation",
    caption: "World Cities Day 2026 dialogue",
    category: "Dialogues",
    width: 820,
    height: 1100,
    focus: "top",
  },
  {
    src: "/images/gallery/wuf13-partners.webp",
    alt: "FutureARCH partners together on the World Urban Forum stage",
    caption: "Partners at the World Urban Forum",
    category: "Forums",
    width: 1600,
    height: 1200,
  },
];

export const GALLERY_FILTERS = ["All", ...new Set(GALLERY.map((g) => g.category))] as const;
