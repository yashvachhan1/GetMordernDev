import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import MobileCallBar from "@/components/site/MobileCallBar";
import SmoothScroll from "@/components/site/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#057c67",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth">
      <body style={{ margin: 0 }}>
        <JsonLd data={[organizationLd, websiteLd]} />
        {children}
        <MobileCallBar />
        <SmoothScroll />
      </body>
    </html>
  );
}
