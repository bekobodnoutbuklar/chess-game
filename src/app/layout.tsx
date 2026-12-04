import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { UserProvider } from "@/components/providers/UserProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  ),
  title: {
    default: "ChessMaster — shaxmatni o‘rganish va o‘ynash",
    template: "%s | ChessMaster",
  },
  description:
    "ChessMaster — o‘zbek tilida shaxmat qoidalari, interaktiv darslar, bot bilan o‘yin va ikki kishilik mahalliy shaxmat platformasi.",
  applicationName: "ChessMaster",
  keywords: ["shaxmat", "chess", "o‘zbekcha", "bot", "shaxmat o‘rganish"],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "ChessMaster — shaxmatni o‘rganish va o‘ynash",
    description:
      "Bot bilan uch darajada o‘ynang, ikki kishilik mahalliy o‘yinda qatnashing va figuralarni interaktiv o‘rganing.",
    siteName: "ChessMaster",
    locale: "uz_UZ",
    type: "website",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "ChessMaster shaxmat platformasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChessMaster — shaxmatni o‘rganish va o‘ynash",
    description:
      "O‘zbek tilidagi zamonaviy shaxmat platformasi: bot, lokal o‘yin, darslar va statistika.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0f0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <UserProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}