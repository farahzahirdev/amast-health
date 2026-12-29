import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import Script from "next/script";
import { PAGE } from "@/content/copy";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
  openGraph: {
    title: PAGE.hero.heading,
    description: PAGE.description,
    siteName: "Amast Health",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        {children}
        <Script src="https://go.4tms.com/js/form_embed.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
