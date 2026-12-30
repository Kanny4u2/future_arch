import type { Metadata, Viewport } from "next";
import FloatingActions from "@/components/layout/FloatingActions";
import { SiteContentProvider } from "@/components/layout/SiteContent";
import { getPageSections } from "@/lib/wp";
import { pageMetadata } from "@/lib/seo";
import "@/styles/index.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&family=Anton&display=swap";

const ICONS: Metadata["icons"] = {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
};

/** Homepage title and description (also the default for any page without its own): Site-wide → Search engines. */
export async function generateMetadata(): Promise<Metadata> {
  return { ...(await pageMetadata("home")), icons: ICONS };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f1a14" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // header, footer, floating buttons and the contact form read this (FutureARCH → Other pages → Site-wide)
  const site = await getPageSections("site");
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/images/gallery/wuf13-partners.webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <SiteContentProvider value={site}>
          <a className="skip-link" href="#main">
            {site.header.skipLink}
          </a>
          {children}
          <FloatingActions />
        </SiteContentProvider>
      </body>
    </html>
  );
}
