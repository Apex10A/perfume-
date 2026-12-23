import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { FeaturedProvider } from "@/components/featured/FeaturedProvider";
import { Masthead } from "@/components/layout/Masthead";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { brand, copy, tokens } from "@/config/brand";
import "./globals.css";

// Display: Playfair Display 400, with italic for emphasis.
// `subsets` only controls preloading; other character ranges still load on demand.
const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

// Body and UI: Inter 400 and 500.
const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: brand.name,
  description: brand.description,
};

export const viewport: Viewport = {
  themeColor: tokens.paper,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`}>
      <body id="top" className="min-h-dvh bg-paper font-sans text-ink">
        <a
          href="#main"
          className="label sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {copy.skipLink}
        </a>
        <MotionProvider>
          <FeaturedProvider>
            <ScrollProgress />
            <Masthead />
            <main id="main">{children}</main>
          </FeaturedProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
