import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { brand } from "@/config/brand";
import "./globals.css";

// `subsets` only controls preloading: every unicode range (including the
// "vietnamese" one that carries Ọ and other Yoruba dotted letters) stays in
// the CSS and downloads on demand. Preloading just "latin" keeps the hero
// image from competing with font files. Only the weights the design uses.
const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} · ${brand.tagline}`,
  description: brand.description,
};

export const viewport: Viewport = {
  themeColor: brand.colors.ink,
  colorScheme: "dark",
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="min-h-dvh bg-ink font-sans text-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          {modal}
        </MotionProvider>
      </body>
    </html>
  );
}
