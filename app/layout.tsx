import type { Metadata, Viewport } from "next";
import FloatingActions from "@/components/layout/FloatingActions";
import "@/styles/index.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&family=Anton&display=swap";

export const metadata: Metadata = {
  title: "FutureARCH — Climate-resilient housing, delivered",
  description:
    "FutureARCH turns global housing and climate commitments into practical, affordable action for communities.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f1a14" };

export default function RootLayout({ children }: LayoutProps<"/">) {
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
          imageSrcSet="/images/hero-tower-m.webp 800w, /images/hero-tower.webp 1200w"
          imageSizes="(max-width: 767px) 100vw, 62vw"
          fetchPriority="high"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
