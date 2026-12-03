import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { default: "DailyTools — Practical tools for everyday work", template: "%s | DailyTools" },
  description: siteConfig.description,
  applicationName: "DailyTools",
  icons: {
    icon: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-icon.png",
  },
  keywords: ["free online tools", "image tools", "PDF tools", "text tools", "developer utilities", "privacy-first"],
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: "DailyTools — One place. Every tool you need.",
    description: "Free, simple and privacy-first online utilities.",
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><Providers><Header /><a className="skip-link" href="#main-content">Skip to content</a><main id="main-content" className="main-shell">{children}</main><Footer /></Providers></body></html>;
}
