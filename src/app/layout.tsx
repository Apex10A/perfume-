import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { brand, tokens } from "@/config/brand";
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
      <body className="min-h-dvh bg-paper font-sans text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
