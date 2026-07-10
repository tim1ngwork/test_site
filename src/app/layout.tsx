import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import "./globals.css";

// next/font: шрифты хоста, без сторонних запросов в браузере.
const display = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const sans = Inter({
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Йога на крыше — практика под куполом в Москве",
    template: "%s · Йога на крыше",
  },
  description:
    "Пространство для йоги, восстановления и тишины на крыше в центре Москвы. " +
    "Хатха, виньяса, инь-йога и восстановительные практики под тёплым куполом.",
  keywords: [
    "йога Москва",
    "йога на крыше",
    "хатха йога",
    "виньяса флоу",
    "инь-йога",
    "восстановление",
    "wellness Москва",
  ],
  applicationName: "Йога на крыше",
  authors: [{ name: "Studio Rooftop Yoga" }],
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "Йога на крыше — практика под куполом",
    description:
      "Йога, восстановление и тишина на крыше в центре Москвы. Под тёплым куполом.",
    siteName: "Йога на крыше",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E1B4B",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={cn(display.variable, sans.variable)}>
      <body className="font-sans antialiased bg-cream text-ink-800 min-h-screen">
        <a
          href="#main"
          className="sr-only-focusable fixed left-2 top-2 z-50 rounded-md bg-ink-800 px-3 py-2 text-sm text-white"
        >
          К содержимому
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
