import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SampleBanner } from "@/components/sample-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Sample preview`,
    template: `%s | ${site.name}`,
  },
  description:
    "Conceptual premium preview for Atriwal Amusement Park and Resort in Indore. Opening, rates, and contact are placeholders.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} h-full antialiased`}>
      <body className="premium-shell flex min-h-full flex-col bg-ivory text-foreground">
        <SampleBanner />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
